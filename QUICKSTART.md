# 🚀 QUICKSTART - So startest du die App mit Claude Code

## Für Claude Code (im anderen Tab)

Kopiere diese Nachricht in deinen **Claude Code Chat**:

```
Bitte führe folgende Schritte aus:

1. Navigiere in das Verzeichnis: /mnt/user-data/outputs/onedrive-onthisday-angular
2. Führe "npm install" aus
3. Starte die App mit "npm start"

Das ist ein Angular-Projekt für OneDrive "An diesem Tag".
```

## Manuelle Installation (falls ohne Claude Code)

```bash
cd /mnt/user-data/outputs/onedrive-onthisday-angular

# Dependencies installieren
npm install

# App starten
npm start
```

Die App öffnet sich automatisch im Browser unter **http://localhost:4200**

## Erster Start

### 1. Azure App Registration erstellen

Beim ersten Start der App:

1. Du siehst eine Setup-Seite mit Anweisungen
2. Klicke auf den Link zu Azure Portal
3. Erstelle eine neue App Registration:
   - Name: `OneDrive On This Day`
   - Account Type: `Personal Microsoft accounts only`
   - Redirect URI: `http://localhost:4200` (als SPA)
4. Kopiere die **Client ID**

### 2. In der App konfigurieren

1. Füge die Client ID in das Feld ein
2. Klicke "App konfigurieren"
3. Seite lädt neu
4. Melde dich mit Microsoft an
5. Wähle ein Datum und suche Fotos! 📸

## Features

✅ Findet Fotos vom gleichen Tag über alle Jahre  
✅ Schöne Material Design UI  
✅ Vollbild-Ansicht  
✅ EXIF-Daten (Kamera, Datum, etc.)  
✅ Nach Jahren gruppiert  

## Beispiel-Workflow

```
1. App startet → Setup-Seite
2. Azure App erstellen → Client ID kopieren
3. Client ID eingeben → App konfiguriert
4. Mit Microsoft anmelden → Zugriff erlauben
5. Datum wählen (z.B. heute oder Geburtstag)
6. "Fotos suchen" klicken
7. Ergebnisse ansehen! 🎉
```

## Wichtige URLs

- **App**: http://localhost:4200
- **Azure Portal**: https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade

## Troubleshooting

**"Cannot find module '@angular/cli'"**
→ Führe `npm install` nochmal aus

**"Port 4200 already in use"**
→ Stoppe andere Angular-Apps oder ändere Port mit `ng serve --port 4201`

**"Authentication Error"**
→ Prüfe Client ID und Redirect URI in Azure

Viel Spaß! 🎊
