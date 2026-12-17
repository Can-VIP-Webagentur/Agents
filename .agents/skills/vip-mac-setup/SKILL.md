---
name: vip-mac-setup
description: "Bei „neuer Mac“, „richte meinen Arbeitsplatz ein“ oder Gerätewechsel die Agenturumgebung mit Git, GitHub, Codex und Claude prüfen und projektweise einrichten."
---

# Wiederholbare Einrichtung

1. Starte mit einer Bestandsliste. Prüfe macOS und Architektur, freien Platz, vorhandene Backups, Git, gh, Node, Codex, Claude und Blender. Zeige nur Status und Versionen. Bei einem Gerätewechsel die alten lokalen Projekte auf nicht übertragene Änderungen prüfen. Keine gelöschten Skills aus Backups reaktivieren.
2. Ermittle je Repository benötigte Werkzeuge aus Lockfiles und Versionsdateien. Verwende eine vorhandene kompatible Installation. Für fehlende Werkzeuge aktuelle offizielle Installationshinweise prüfen. Keine pauschalen Upgrades oder undurchsichtigen Remote-Installationsskripte.
3. Persönliche Anmeldungen im jeweiligen Programm durchführen lassen. Bei GitHub den aktiven Account und die Organisation unterscheiden. gh auth status und Git-Identität prüfen, keine Tokens ausgeben. Zugangsdaten nur im Schlüsselbund. GitHub-CLI bei Bedarf mit gh auth login --web --git-protocol https und gh auth setup-git verbinden.
4. Nur ausgewählte Repositories in separate Ordner klonen. Bestehende Ordner anhand des Remotes zuordnen und ungespeicherte Änderungen respektieren. Das öffentliche Agents-Kit enthält keine privaten Aufgaben oder Kundendaten.
5. Aus dem geprüften Agents-Checkout node --test test.mjs ausführen. Für jeden Zielordner zuerst node install.mjs PFAD als Vorschau starten. Konflikte einzeln klären. Bei autorisierter Installation mit --apply übernehmen. Bestehende Regeln mit --keep-rules bewahren und die Freigabegrenzen im Ziel gesondert prüfen.
6. In neuen Codex- und Claude-Sitzungen die geltenden Grenzen und die gefundenen Skills abfragen. Keine Probeveröffentlichung oder Mediengenerierung. Freigabepflicht, aktiven Remote und erneut leere Installationsvorschau dokumentieren. Ungeprüfte Anmeldungen und fehlende Rechte explizit nennen.
