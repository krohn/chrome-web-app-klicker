# Texte für den Chrome Web Store

Diese Texte gehören in das Chrome Web Store Developer Dashboard. Jeder Abschnitt nennt das Feld, in das der Text gehört.

## Store-Eintrag

### Name

Kommt aus `manifest.json`: Web-App-Klicker

### Kurzbeschreibung

Kommt aus `manifest.json` (höchstens 132 Zeichen):

Klickt auf festgelegten Websites automatisch Buttons mit festgelegten Texten, z. B. „Stattdessen die Web-App verwenden“.

### Beschreibung

```text
Web-App-Klicker klickt automatisch auf Buttons, die Sie sonst jedes Mal selbst klicken müssten.

Viele Websites fragen bei jedem Besuch, ob Sie eine Desktop-App herunterladen möchten. Erst nach einem Klick auf „Stattdessen die Web-App verwenden“ geht es im Browser weiter. Diese Erweiterung übernimmt diesen Klick für Sie.

So funktioniert es:
• Sie legen Regeln fest. Jede Regel verbindet eine Website mit einem Button-Text.
• Auf passenden Seiten sucht die Erweiterung nach Buttons und Links mit diesem Text.
• Jeden passenden Button klickt sie genau einmal.
• Buttons, die später erscheinen, erkennt sie ebenfalls.
• Auf Seiten ohne passende Regel tut die Erweiterung nichts.

Einstellungen:
• Regeln für beliebige Websites anlegen und löschen. Subdomains sind eingeschlossen.
• Wartezeit vor dem Klick einstellen. Vorgabe: 250 ms.
• Regeln als JSON-Datei exportieren und importieren.

Vorgabe nach der Installation:
Regeln für die Web-App-Anmeldung von Microsoft-Diensten (microsoft.com, msac.com) mit den Texten „Stattdessen die Web-App verwenden“, „Stattdessen die Webapp benutzen“ und „Weiter in der Web-App“.

Datenschutz:
• Die Erweiterung sammelt keine Daten.
• Sie sendet nichts an Server.
• Sie lädt keinen fremden Code nach.
• Ihre Regeln speichert Chrome in Ihrem Browser-Profil.

Hinweis:
Diese Erweiterung ist ein privates Projekt. Sie steht in keiner Verbindung zur Microsoft Corporation. Microsoft und Microsoft Teams sind Marken der Microsoft Corporation.
```

### Kategorie

Tools

### Sprache

Deutsch

## Datenschutz

### Alleiniger Zweck

```text
Die Erweiterung klickt auf vom Nutzer festgelegten Websites automatisch auf Buttons mit vom Nutzer festgelegten Texten.
```

### Begründung für die Berechtigung „storage“

```text
Die Erweiterung speichert die Regeln (Website und Button-Text) und die Wartezeit des Nutzers. Ohne diese Berechtigung gingen die Einstellungen verloren.
```

### Begründung für den Hostzugriff (`https://*/*`)

```text
Der Nutzer legt die Websites in den Einstellungen selbst fest. Die Erweiterung kennt diese Websites deshalb nicht im Voraus. Das Content-Script läuft auf allen https-Seiten. Auf Seiten ohne passende Regel beendet es sich sofort, ohne die Seite zu lesen oder zu ändern.
```

### Remote-Code

Nein, ich verwende keinen Remote-Code.

### Datennutzung

- Keine Kategorie ankreuzen. Die Erweiterung sammelt keine Nutzerdaten.
- Alle 3 Erklärungen bestätigen: kein Verkauf an Dritte, keine Nutzung für fremde Zwecke, keine Nutzung zur Kreditwürdigkeit.

### Datenschutzerklärung (URL)

Nicht nötig, weil die Erweiterung keine Nutzerdaten sammelt.
