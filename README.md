# Web-App-Klicker

Du darfst/kannst MS Teams nur im Browser nutzen, und willst die permanente Rückfrage zum Download der Teams-App nicht mehr sehen? Ich auch nicht, darum habe ich diese Erweiterung mit Claude erstellt.

> **Privatprojekt.** Dieses Projekt ist ein privates Hobbyprojekt. Es steht in keiner Verbindung zur Microsoft Corporation. Microsoft hat es weder geprüft noch unterstützt oder freigegeben.

Chrome-Extension, die auf festgelegten Websites automatisch auf Buttons mit festgelegten Texten klickt.

Vorgabe: Auf `*.microsoft.com` und `*.msac.com` klickt sie auf Buttons, die einen der folgenden Texte enthalten:

- „Stattdessen die Web-App verwenden"
- „Stattdessen die Webapp benutzen"
- „Weiter in der Web-App"

## Installation

1. `chrome://extensions` öffnen
2. „Entwicklermodus" oben rechts aktivieren
3. „Entpackte Erweiterung laden" → diesen Ordner auswählen

### Schalter „Zugriff auf Datei-URLs zulassen" und „Fehler erfassen"

Die Erweiterung braucht keinen der beiden Schalter. Sie läuft nur auf `https`-Seiten und liest keine Dateien.

Chrome zeigt beide Schalter bei jeder entpackten Erweiterung an und schaltet sie ein. Das Manifest kann das nicht ändern.

So schalten Sie beide Schalter aus:

1. `chrome://extensions` öffnen.
2. Bei „Web-App-Klicker" auf „Details" klicken.
3. „Zugriff auf Datei-URLs zulassen" ausschalten.
4. „Fehler erfassen" ausschalten.

Chrome speichert diese Einstellung. Sie bleibt auch nach „Neu laden" der Erweiterung erhalten.

## Gepackte Version

Eine gepackte Version hat gegenüber der entpackten Version diese Vorteile:

- Chrome zeigt die Schalter „Zugriff auf Datei-URLs zulassen" und „Fehler erfassen" nicht an.
- Der Zugriff auf Datei-URLs ist ausgeschaltet.
- Der Entwicklermodus ist nicht nötig.
- Chrome aktualisiert die Erweiterung automatisch, wenn sie aus dem Chrome Web Store kommt.

### Weg 1: Chrome Web Store (empfohlen)

Chrome installiert gepackte Erweiterungen ohne Richtlinie nur aus dem Chrome Web Store. Die Sichtbarkeit „Nicht gelistet" reicht für den eigenen Gebrauch.

1. ZIP-Datei erstellen:

   ```sh
   mkdir -p dist
   zip -r dist/web-app-klicker.zip manifest.json defaults.js content.js options.html options.js icons -x '*.DS_Store'
   ```

2. Im [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) ein Entwicklerkonto anlegen. Google verlangt dafür einmalig 5 USD.
3. „Neues Element" wählen und `dist/web-app-klicker.zip` hochladen.
4. Bei „Sichtbarkeit" „Nicht gelistet" wählen.
5. Die Erweiterung zur Prüfung einreichen.
6. Nach der Freigabe den Link zum Eintrag öffnen und „Hinzufügen" klicken.
7. Die entpackte Version unter `chrome://extensions` entfernen.

Für ein Update die Versionsnummer in `manifest.json` erhöhen, eine neue ZIP-Datei erstellen und hochladen.

### Weg 2: Eigene CRX-Datei

Warnung: Chrome lehnt eine selbst gepackte CRX-Datei unter Windows und macOS ab („CRX_REQUIRED_PROOF_MISSING"). Sie lässt sich nur über eine Unternehmensrichtlinie installieren, zum Beispiel `ExtensionInstallAllowlist` oder `ExtensionInstallForcelist`.

Warnung: Die Datei `.pem` ist der private Schlüssel der Erweiterung. Nicht weitergeben und nicht einchecken. Ohne diese Datei lässt sich keine Update-Version mit derselben Erweiterungs-ID erstellen.

1. `chrome://extensions` öffnen.
2. „Erweiterung packen" klicken.
3. Als Stammverzeichnis diesen Ordner wählen. Das Feld „Privater Schlüssel" beim ersten Mal leer lassen.
4. „Erweiterung packen" klicken. Chrome erstellt `chrome-web-app-klicker.crx` und `chrome-web-app-klicker.pem` neben dem Ordner.
5. Für jedes weitere Paket die vorhandene `.pem`-Datei als „Privater Schlüssel" angeben.

## Einstellungen

Die Einstellungen öffnen sich per Rechtsklick auf das Erweiterungs-Icon → „Optionen".

- **Verzögerung (ms):** Wartezeit nach dem Laden und nach jeder DOM-Änderung. Vorgabe: 250.
- **Regeln:** Jede Regel verbindet genau eine Website mit genau einem Suchwort. Subdomains sind eingeschlossen.
- **Export/Import:** Die Regeln lassen sich als JSON-Datei exportieren und importieren. Ein Import ersetzt alle bestehenden Regeln und speichert sie sofort.

Format der JSON-Datei:

```json
{
  "rules": [
    { "domain": "microsoft.com", "phrase": "Weiter in der Web-App" }
  ]
}
```

Änderungen gelten nach dem Neuladen der Seite.

Hinweis: Weil die Websites frei wählbar sind, braucht die Erweiterung Zugriff auf alle `https`-Seiten. Auf Seiten ohne passende Regel beendet sich das Skript sofort.

## Funktionsweise

Nach `DOMContentLoaded` + Verzögerung (Vorgabe: 250 ms) wird nach Buttons (`button`, `a`, `[role="button"]`) mit einem Suchwort aus den Regeln der aktuellen Website gesucht und jeder einmal geklickt (Whitespace-normalisierter Substring-Match). Später erscheinende Buttons (z. B. per SPA-Navigation) werden über einen `MutationObserver` ebenfalls nach der Verzögerung erfasst.

## Dateien

- `manifest.json` – Manifest V3
- `defaults.js` – Vorgabewerte der Einstellungen
- `content.js` – Logik
- `options.html`, `options.js` – Einstellungsseite
- `store/beschreibung.md` – Texte für den Chrome Web Store
- `icons/` – Eigene Icons (16, 32, 48, 128 px), selbst erstellt; keine Microsoft-Logos oder -Grafiken

## Marken und Rechte

Microsoft® und Microsoft Teams™ sind Marken oder eingetragene Marken der Microsoft Corporation in den USA und/oder anderen Ländern. © Microsoft Corporation. Alle Rechte an diesen Marken und Produkten liegen bei der Microsoft Corporation.

Microsoft und Microsoft Teams sind keine Produkte des Autors dieses Projekts. Die Namen dienen nur zur Beschreibung, mit welchen Websites die Erweiterung funktioniert.
