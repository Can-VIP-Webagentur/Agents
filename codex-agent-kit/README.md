# Codex Agent Kit

Dieses Paket enthält Projektregeln und einen lokalen GSAP-Import.

## Installation

1. Kopiere den Inhalt dieses Ordners in den Hauptordner deines Projekts.
2. Behalte eine vorhandene `AGENTS.md` und führe die Regeln bei Bedarf zusammen.
3. Installiere GSAP, falls es noch nicht im Projekt vorhanden ist:

   ```bash
   npm install gsap
   ```

4. Starte eine neue Codex-Sitzung im Repository.
5. Prüfe die Einrichtung mit:

   ```text
   Prüfe die aktiven Projektanweisungen.
   Nimm keine Änderungen vor.
   ```

## Enthalten

- `AGENTS.md` – dauerhafte Projektregeln
- `src/animations/gsap.ts` – zentraler lokaler GSAP-Import
- `THIRD_PARTY_LICENSES/` – Lizenztexte zu früher mitgelieferten GSAP- und Three.js-Skills

## Feste Regeln

- Kein Sites Hosting
- Kein automatisches Deployment
- Websites bleiben lokal im Repository
- Animationen immer mit lokal eingebundenem GSAP
- Normale Websites immer auf lokales SEO prüfen
- Landingpages nur auf ausdrückliche Anweisung auf lokales SEO prüfen
