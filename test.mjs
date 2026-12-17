import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import os from 'node:os';
import path from 'node:path';

function fixture(t) {
  const base=fs.mkdtempSync(path.join(os.tmpdir(),'vip-check-'));
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const project=path.join(base,'Projekt mit Leerzeichen');
  fs.mkdirSync(project);
  const run=(...opts)=>spawnSync(process.execPath,[fileURLToPath(new URL('./install.mjs',import.meta.url)),project,...opts],{encoding:'utf8'});
  return {project,run,base};
}

test('Vorschau, Installation, Plattformgleichheit und Wiederholung',t=>{
  const {project,run}=fixture(t);
  assert.equal(run().status,0);
  assert.deepEqual(fs.readdirSync(project),[]);
  assert.equal(run('--apply').status,0);
  const file=rel=>fs.readFileSync(path.join(project,rel),'utf8');
  assert.equal(file('CLAUDE.md'),'@AGENTS.md\n');
  const index=JSON.parse(file('.vip-kit.json'));
  assert.equal(Object.keys(index).length,170);
  assert.equal(fs.readdirSync(path.join(project,'.agents/skills')).length,40);
  for(const key of Object.keys(index).filter(k=>k.startsWith('.agents/skills/'))){
    assert.equal(file(key),file(key.replace('.agents/','.claude/')));
  }
  for(const name of fs.readdirSync(path.join(project,'.agents/skills'))){
    assert.equal(file('.agents/skills/'+name+'/SKILL.md'),file('.claude/skills/'+name+'/SKILL.md'));
  }
  assert.match(run('--apply').stdout,/ 0 Dateien/);
  const custom=path.join(project,'.agents/skills/vip-drehplan/SKILL.md');
  fs.writeFileSync(custom,'eigene Fassung');
  assert.equal(run('--apply').status,1);
  assert.equal(fs.readFileSync(custom,'utf8'),'eigene Fassung');
});
test('Bestehende Regeln verhindern Teilinstallation',t=>{
  const {project,run}=fixture(t);
  fs.writeFileSync(path.join(project,'CLAUDE.md'),'bestehende Regeln');
  assert.equal(run('--apply').status,1);
  assert.deepEqual(fs.readdirSync(project),['CLAUDE.md']);
  assert.equal(run('--apply','--keep-rules').status,0);
  assert.equal(fs.readFileSync(path.join(project,'CLAUDE.md'),'utf8'),'bestehende Regeln');
  assert.ok(fs.existsSync(path.join(project,'.codex/agents/vip-reviewer.toml')));
});
test('Keine Schreibvorgänge über fremde Symlinks',t=>{
  const {project,run,base}=fixture(t);
  fs.symlinkSync(base,path.join(project,'.agents'));
  assert.notEqual(run('--apply').status,0);
  assert.equal(fs.existsSync(path.join(base,'skills')),false);
});
test('Unveränderte Kit-Regeln aktualisieren, lokale Änderungen schützen',async t=>{
  const {project,run}=fixture(t);
  const {createHash}=await import('node:crypto');
  assert.equal(run('--apply').status,0);
  const rules=path.join(project,'AGENTS.md');
  const index=path.join(project,'.vip-kit.json');
  const current=fs.readFileSync(rules,'utf8');
  const old='Alte Kit-Regeln';
  fs.writeFileSync(rules,old);
  const state=JSON.parse(fs.readFileSync(index,'utf8'));
  state['AGENTS.md']=createHash('sha256').update(old).digest('hex');
  fs.writeFileSync(index,JSON.stringify(state));
  assert.equal(run('--apply').status,0);
  assert.equal(fs.readFileSync(rules,'utf8'),current);
  for(const [,name] of current.matchAll(/\b((?:vip|threejs|gsap)-[a-z0-9-]+|frontend-design)\b/g)){
    for(const [skills,agents,ext] of [['.agents','.codex','toml'],['.claude','.claude','md']]){
      assert.ok(fs.existsSync(path.join(project,skills,'skills',name,'SKILL.md'))||
        fs.existsSync(path.join(project,agents,'agents',name+'.'+ext)),name);
    }
  }
  fs.appendFileSync(rules,'Eigener Zusatz');
  assert.equal(run('--apply').status,1);
  assert.equal(fs.readFileSync(rules,'utf8'),current+'Eigener Zusatz');
});
