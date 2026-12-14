# Teams-in-WebApp

Du darfst/kannst MS Teams nur im Browser nutzen, und willst die permanente Rückfrage zum Download der Teams-App nicht mehr sehen? Ich auch nicht, darum habe ich diese Erweiterung mit Claude erstellt.

> **Privatprojekt.** Dieses Projekt ist ein privates Hobbyprojekt. Es steht in keiner Verbindung zur Microsoft Corporation. Microsoft hat es weder geprüft noch unterstützt oder freigegeben.

Chrome-Extension, die auf `*.microsoft.com` und `*.msac.com` automatisch auf Buttons klickt, die einen der folgenden Texte enthalten:

- „Stattdessen die Web-App verwenden"
- „Stattdessen die Webapp benutzen"
- „Weiter in der Web-App"

## Installation

1. `chrome://extensions` öffnen
2. „Entwicklermodus" oben rechts aktivieren
3. „Entpackte Erweiterung laden" → diesen Ordner auswählen

## Funktionsweise

Nach `DOMContentLoaded` + 250 ms wird nach passenden Buttons (`button`, `a`, `[role="button"]`) gesucht und jeder einmal geklickt (Whitespace-normalisierter Substring-Match). Später erscheinenende Buttons (z. B. per SPA-Navigation) werden über einen `MutationObserver` ebenfalls nach 250 ms erfasst.

## Dateien

- `manifest.json` – Manifest V3
- `content.js` – Logik
- `icons/` – Eigene Icons (16, 32, 48, 128 px), selbst erstellt; keine Microsoft-Logos oder -Grafiken

## Marken und Rechte

Microsoft® und Microsoft Teams™ sind Marken oder eingetragene Marken der Microsoft Corporation in den USA und/oder anderen Ländern. © Microsoft Corporation. Alle Rechte an diesen Marken und Produkten liegen bei der Microsoft Corporation.

Microsoft und Microsoft Teams sind keine Produkte des Autors dieses Projekts. Die Namen dienen nur zur Beschreibung, mit welchen Websites die Erweiterung funktioniert.
