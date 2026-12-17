---
name: vip-blender-previz
description: "Bei „die Kamera soll durch die Halle fliegen“, 3D-Referenzen oder einfachen Platzhaltern für eine Kamerafahrt eine Blender-Vorschau planen. Keine Generierung."
---

# Minimaler räumlicher Test

Leite Startbild, Endbild, Dauer, Bildrate und Zielformat aus dem Briefing ab. Plane zuerst drei Standbilder mit Start, engster Passage und Ende. Gib konkrete Maße, Koordinaten, Brennweite und Frame-Nummern an. Markiere geschätzte Werte. Verwende bei N Bildern die Frames 1 bis N.

- Nutze Bodenflächen, Quader für Körper oder Autos, Zylinder für Reifen und Rohre, Kugeln für Köpfe. Eine farbige Fläche markiert die Vorderseite. Ergänze Geometrie nur für Verdeckung, Größenbezug, Kontakt oder Silhouette.
- Halte die Brennweite für eine Fahrt zunächst fest. Gerade Wege mit Positions-Keyframes, gekrümmte Wege mit Follow Path steuern. Bei Bedarf separates Blickziel mit Track To, lokale Blickachse −Z und Oben Y. Rollwinkel und abrupte Drehungen prüfen.
- Beispiel für eine aufrechte Kamera neben einem 4,5 m langen Fahrzeug entlang der Y-Achse. Fahrzeugmitte bei (0,0,0.75), Breite 1,9 m. Kamera bewegt sich in vier Sekunden bei 24 fps von (3,-4,1.3) über (3,0,1.3) nach (3,4,1.3). Blickziel (0,0,0.8), zunächst 35 mm. Bildausschnitt am echten Sensor und Format prüfen. Diese Werte zeigen einen Testaufbau.
- Vorschau in Kamerasicht ohne Overlays und ohne aufwendige Oberflächen rendern. Auf Kollisionen, Clipping, Tempo und Lesbarkeit am Telefon prüfen. Keine bestehende Blender-Szene überschreiben.
- Bei Übergabe das Video nur als Bewegungsquelle kennzeichnen. Für den Look separate Bilder verwenden. Präzise Endbilder bei Bedarf direkt in Blender oder im Schnitt fertigen. Keine Übertragung an externe Dienste und keine Credit-Ausgabe.
