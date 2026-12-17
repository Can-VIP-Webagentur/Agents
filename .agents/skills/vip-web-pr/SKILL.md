---
name: vip-web-pr
description: "Für beauftragte Änderungen an Websites wie „bau die Startseite um“, „fix das Menü“ oder „setz das so um“ Git bis zum sicheren Pull Request begleiten. Bei reiner Beratung oder Prüfung nicht anwenden."
---

# Webauftrag

Vor Layoutarbeit vip-design-system laden. Bei Bewegungs- und 3D-Aufträgen die Zuordnung in AGENTS.md beachten. 3D mit threejs-testing und threejs-accessibility prüfen. Der Build allein belegt keine funktionierende Animation.

- Prüfe git status, aktuellen Branch, Remote, Hauptbranch und Projektanweisungen. Ordne die Domain dem richtigen Repository zu. Prüfe Workflows, Hosting-Integrationen und produktive Branches. Bei unklarer Veröffentlichungswirkung lokal weiterarbeiten und vor dem betroffenen Netzwerkschritt stoppen.
- Nutze für jeden Auftrag einen eigenen Branch. Bei paralleler Arbeit getrennte Worktrees, Testdaten und Ports nutzen. Unbekannte Änderungen nie zurücksetzen, aufnehmen oder überschreiben. Ein schreibender Bearbeiter pro Arbeitsverzeichnis.
- Lies Lockfile und Projektskripte. Bei Designaufträgen vip-art-direction heranziehen. Führe relevante Tests, Lint, Build und bei Oberflächen vip-web-review aus. Fehlende Prüfungen begründen. Belege ohne personenbezogene Daten sichern.
- Prüfe git diff und git diff --cached --check. Nur die zum Auftrag gehörenden Pfade gezielt aufnehmen. Keine Schlüssel, privaten Medien, Kundendaten oder lokalen Konfigurationen hochladen. Vor einem erneuten Push oder PR-Versuch erst vorhandenen Remote-Stand und offene PRs prüfen.
- Wenn sicher, Branch pushen und PR mit Ziel, Änderung, Testnachweisen, Einschränkungen und Rückweg öffnen. Keine Live-Schaltung, kein automatisches Zusammenführen. Nur nach ausdrücklicher Freigabe für den konkreten Stand und bei ausgeschlossener Veröffentlichung zusammenführen. Geänderte Commit-ID erfordert erneute Freigabe.
