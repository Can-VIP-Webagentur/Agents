# VIP Agentur-Kit

Neun deutschsprachige Skills und fünf spezialisierte Rollen für Codex und Claude Code. Der Hauptagent setzt Änderungen um. Die übrigen Rollen geben Empfehlungen oder prüfen das Ergebnis.

## Schnellstart

Das Repository in einem vertrauenswürdigen Projektkontext öffnen. Die Ordner für beide Werkzeuge sind bereits enthalten. Für andere Projekte genügt Node.js ab Version 22. Keine npm-Pakete erforderlich. Zuerst dieses Repository klonen und im Klon ausführen.

```sh
node --test test.mjs
node install.mjs "/Pfad/zum/Projekt"
node install.mjs "/Pfad/zum/Projekt" --apply
```

Der Zielordner muss existieren. Ohne --apply zeigt der Befehl eine Vorschau. Die Installation erzeugt projektlokale Dateien und die Prüfsummenliste .vip-kit.json. Sie verändert weder globale Profile noch Anmeldungen. Nach einer Installation eine neue Sitzung öffnen. In Kundenprojekten die erzeugten Dateien und die Prüfsummenliste zusammen behandeln.

Bei abweichenden vorhandenen Regeln stoppt der Standardlauf vor dem Schreiben. Mit --keep-rules bleiben vorhandene AGENTS.md und CLAUDE.md erhalten. Dann die [Projektregeln](codex-agent-kit/AGENTS.md) selbst abgleichen und in CLAUDE.md den Import @AGENTS.md berücksichtigen. Keine widersprüchlichen Freigaberegeln aktiv lassen.

## Welcher Skill hilft wann?

| Auftrag | Skill | Prüfbares Ergebnis |
| --- | --- | --- |
| Neuen Mac einrichten | [vip-mac-setup](skills/vip-mac-setup/SKILL.md) | Werkzeugbestand, fehlende Anmeldungen, Wiederholungstest |
| Kundenwebsite ohne austauschbaren Aufbau | [vip-art-direction](skills/vip-art-direction/SKILL.md) | Zwei eigenständige Richtungen mit Bild- und Schriftkonzept |
| Design und Bedienbarkeit prüfen | [vip-web-review](skills/vip-web-review/SKILL.md) | Gewichtete Kritik und reproduzierbare Browserbefunde |
| Webauftrag bearbeiten | [vip-web-pr](skills/vip-web-pr/SKILL.md) | Getesteter Branch und Pull Request |
| Kurzvideo-Trends prüfen | [vip-trends](skills/vip-trends/SKILL.md) | Datierte Originale und getrennte Hypothesen |
| Redaktionsplan erstellen | [vip-drehplan](skills/vip-drehplan/SKILL.md) | Skript, Alternativanfänge, Aufnahmereihenfolge |
| Moodboard auswerten | [vip-higgsfield](skills/vip-higgsfield/SKILL.md) | Referenzplan, Modellwahl und Prompts |
| Kamerafahrt planen | [vip-blender-previz](skills/vip-blender-previz/SKILL.md) | Geometrie, Kamera und Keyframes |
| Arbeitstag strukturieren | [vip-tagesplan](skills/vip-tagesplan/SKILL.md) | Freie Zeitblöcke, Konflikte und Rückfragen |

Beispiel für Codex
> $vip-art-direction Entwirf zwei Ansätze für eine Werkstatt mit Originalfotos von Lackreparaturen. Zeige, wie sich beide auf einem Telefon unterscheiden.

Beispiel für Claude Code
> /vip-web-review Prüfe den lokalen Entwurf bei drei Breiten. Begründe die wichtigsten Änderungen.

## Rollen und Grenzen

Die [Rollendefinitionen](roles.json) erzeugen vip-art-director, vip-reviewer, vip-researcher, vip-producer und vip-previs. Claude erhält begrenzte Werkzeuglisten. Codex nutzt eine schreibgeschützte Sandbox. Nur der Hauptagent bearbeitet Projektdateien. Für die unabhängige Bewertung einer Website die Anforderungen und Screenshots übergeben, ohne die Entwurfsentscheidung vorwegzunehmen.

Die Regeln steuern das Verhalten der Assistenten. Sie sind keine technische Sperre für externe Dienste. Keine produktiven Hosting-Schlüssel oder kostenpflichtigen Generierungswerkzeuge an prüfende Rollen anbinden. Vor jeder möglichen Higgsfield-Ausgabe einzeln fragen. Websites veröffentlicht nur der Inhaber. Der Tagesplan ist eine Planungshilfe, kein laufender Slack-Dienst.

## Pflege

Quellen sind skills/, roles.json und codex-agent-kit/AGENTS.md. Änderungen mit node install.mjs . --apply im Kit spiegeln. Bei Änderungen der AGENTS.md die Root-Datei nach Prüfung gezielt angleichen. Anschließend node --test test.mjs ausführen. Lokal geänderte Kopien werden nicht automatisch ersetzt. Aus dem Katalog entfernte Dateien bleiben in Zielprojekten bis zur manuellen Prüfung bestehen.

Für einen fairen Gestaltungsvergleich in getrennten Testprojekten dieselben Texte, Fotos, Breiten und Zeitbudgets verwenden. [Impeccable](https://github.com/pbakaus/impeccable), [Taste Skill](https://github.com/Leonxlnx/taste-skill) und [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) sind optionale Vergleichskandidaten. Sie sind nicht enthalten. Vor einer Übernahme Lizenz, Version, Skripte und externe Verbindungen prüfen.

Die Installation enthält keine Kundenprofile, Drittanbieter-Skills, API-Schlüssel oder kostenpflichtigen Integrationen.
