---
name: vip-webgl
description: "Implementiere oder prüfe WebGL, GLSL, Bildverzerrungen, Flüssigkeitseffekte, Partikel und interaktive Shader auf Websites. Auch ohne Three.js und bei schwarzem Canvas oder Kontextverlust."
---

# WebGL mit belastbarem Fallback

1. Prüfe den vorhandenen Renderer und die benötigten Features. Bei Three.js WebGLRenderer nutze threejs-shaders. Bei WebGPURenderer verwende threejs-webgpu und TSL. Für einen vorhandenen nativen Canvas keine neue Engine voraussetzen. Bei ausbleibendem Kontext ein lokales Poster mit gleichwertigem HTML-Inhalt erhalten.
2. Bei nativem WebGL2 zunächst ein einfarbiges Testdreieck, dann UV-Farben, Textur und zuletzt den Effekt anzeigen. GLSL ES 3.00 mit passendem Vertex- und Fragmentinterface verwenden. Prüfe Compile- und Linkprotokolle bei der Initialisierung. Shader, Buffer und Attributzustand einmal anlegen. Uniform-Standorte cachen. Keine blockierenden GPU-Abfragen im Frame.
3. CSS-Größe und Zeichenpuffer unterscheiden. Bei Größenänderung die gerundeten Pixelmaße aus sichtbarer Größe und begrenzter Pixeldichte berechnen. Nullgröße aussetzen, viewport und Auflösungsuniform aktualisieren. Zeigerposition relativ zur Canvas-Box normalisieren und die Y-Achse passend zur UV-Konvention behandeln. Seitenverhältnis bei radialen Effekten berücksichtigen.
4. Gleiche Farbtransformation nicht doppelt anwenden. Alpha und Premultiplikation passend zum Compositing wählen. Auf mobilen Geräten Texturauflösung, Renderziele und Passzahl begrenzen. Framezeiten vor und nach Änderungen auf denselben Geräten messen. Animationen außerhalb des Sichtfelds pausieren. Für reduzierte Bewegung einen festen Frame verwenden.
5. Bei webglcontextlost die Standardsperre gegen Wiederherstellung per preventDefault aufheben, Rendering stoppen und Fallback zeigen. Bei webglcontextrestored alle eigenen Ressourcen aus Quelldaten neu anlegen und genau einmal starten. Bei Unmount Animation, Observer und Listener beenden sowie eigene GPU-Ressourcen freigeben. Geteilte Ressourcen respektieren.
6. Prüfe mindestens schmale und breite Ansicht, fehlende Textur, Kontextverlust und Wiederaufnahme in einer isolierten Testseite. Keine Geräteergebnisse ohne Messung behaupten.

[WebGL Best Practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) · [ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)
