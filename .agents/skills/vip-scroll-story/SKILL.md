---
name: vip-scroll-story
description: "Verbinde ScrollTrigger mit GSAP und einer 3D- oder WebGL-Szene, wenn eine Seite beim Scrollen eine Kamera, Produktdrehung, Lichtwechsel oder mehrere Kapitel synchron steuern soll."
---

# Eine Zeitachse für DOM und Szene

- Lege Anfang, Wendepunkt und Schluss für jede Scrollstrecke fest. Verwende eine gemeinsame Fortschrittsquelle von 0 bis 1. Dokumentiere pro Marke Kameraziel, Objektstellung, sichtbaren Text und verfügbare Handlung. Erhalte die logische Reihenfolge im HTML.
- Lies gsap-scrolltrigger und gsap-timeline. Bei Three.js zusätzlich threejs-animation und threejs-scene. Eine pausierbare Master-Timeline steuert numerische Werte an einem stabilen Fortschrittsobjekt. Für gekoppelte Bewegung lineares Scrubbing verwenden. Keine parallelen Tweens auf denselben Zustand und keine Trigger auf Kindern einer gescrubbten Timeline.
- Pinne die stabile Hülle und animiere deren Kinder. Leite Strecken aus der realen Geometrie ab. Messungen nach Layout, Modell- und Schriftladung aktualisieren. Bei Layoutwechsel über matchMedia sauber neu aufbauen. Kein refresh pro Frame.
- Wende die interpolierten Werte in der vorhandenen Renderfunktion an. Quaternionen per slerp, Kameraposition auf dem Pfad und Clip-Zeit absolut aus Fortschritt ableiten. Kein Aufsummieren von Deltas bei rückwärts laufendem Scrollen. In R3F bei Bedarf invalidate auslösen. Keine zweite Render-Schleife oder React-State pro Frame.
- Bei reduzierter Bewegung, fehlendem Kontext oder engem Display lesbare statische Abschnitte mit Poster anbieten. Inhalt und Fokus dürfen nicht in gepinnten Bereichen verschwinden. Eigenen Kontext, Listener und Ressourcen beim Routenwechsel bereinigen. Keine globalen Trigger anderer Komponenten beenden.
- Teste Start, Mitte und Ende in beiden Richtungen, Neuladen mitten im Abschnitt, Rotation, Tastaturnavigation und zweimaliges Verlassen und Zurückkehren. Prüfe das tatsächliche Ergebnis, insbesondere Sprünge, doppelte Spacer und GPU-Last.
