---
name: vip-design-system
description: "Immer vor Webdesign, UI-Bau oder Layoutänderungen das gemeinsame CSS-System für alle Seiten prüfen. Bei unruhigen Seitenrändern, Typografie, Raster, Abständen, Komponenten oder neuen Unterseiten die zentralen :root-Werte verwenden."
---

# Ein Maßsystem pro Website

1. Prüfe globale Styles, Komponentenbibliothek, Tailwind-Theme, Layout-Wrapper, DESIGN.md und zwei bestehende Seiten. Ermittle berechnete Abstände und Schriften am Desktop und auf dem Telefon. Verwende ein vorhandenes System als einzige Quelle. Ändere bei einem lokalen Fix keine globalen Werte ohne Prüfung der betroffenen Ansichten.
2. Bei neuen Websites zuerst die visuelle Richtung klären. Definiere vor dem ersten Seitenabschnitt ein gemeinsames :root oder gleichwertige globale Theme-Tokens. [assets/foundation.css](assets/foundation.css) ist ein anpassbarer, lokal einzubindender Ausgangspunkt. Die Datei nur einmal global laden. Bei vorhandenem System fehlende Rollen ergänzen und die Vorlage nicht zusätzlich einbinden.
3. Entscheide die Lesebreite anhand echter Inhalte. Miss die gewählte Schrift mit Umlauten, Zahlen und langen Wörtern. Lege Breiten, Seiteneinzug, Raster, Lücken, Abstandsstufen, Abschnittsabstand, Schriftfamilien, Gewichte, Größen, Zeilenhöhen und Laufweiten fest. Dokumentiere je Rolle den Einsatz. Größen in rem und fließende Zwischenstufen mit clamp definieren. Textvergrößerung und Umbruch erlauben.
4. Eine gemeinsame Inhaltskante für Header, Hero, Folgebereiche und Footer. Bei vollflächigen Medien liegt der Hintergrund außen und der Text im selben Container wie auf Unterseiten. Verschachtelte Container dürfen den Einzug nicht verdoppeln. Komponentendetails und Abschnitte verwenden getrennte Abstandsrollen. Benachbarte Sektionen teilen sich einen Abstand, statt beide denselben Abstand aufzuschlagen.
5. Komponenten beziehen Größen aus Rollen, etwa --type-title und --space-stack. Keine spontanen Einzelgrößen pro Überschrift, keine zufälligen Margins oder willkürlichen Utility-Werte. Bei einem tatsächlich neuen Bedarf eine Rolle zentral ergänzen. Optischen Ausgleich lokal begründen. Kampagnenvarianten über begrenzte Overrides lösen. Semantisches Heading-Level und optische Größe getrennt wählen.
6. Prüfe die Startseite und eine Unterseite bei 320, 390, 768, 1024, 1440 und 1920 CSS-Pixeln sowie mit 200 Prozent Textvergrößerung. Vergleiche die tatsächlichen linken und rechten Kanten nach dem Laden der Fonts, idealerweise auf 1 CSS-Pixel genau. Prüfe Zwischenbreiten, Schriftumbruch, horizontales Scrollen und Abstände zwischen Sektionen. Melde gemessene Abweichungen sowie bewusst abweichende Elemente.

Die Gestaltung bleibt markenspezifisch. Der gleiche Primitive-Wert darf mehrere Rollen bedienen. Keine zusätzlichen Frameworks für diese Struktur installieren.
