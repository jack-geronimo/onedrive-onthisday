# OneDrive "An diesem Tag" - Angular App

Eine Angular-Anwendung, die Fotos vom gleichen Datum über alle Jahre hinweg aus deinem OneDrive findet und anzeigt.

## Features

✅ **Microsoft Authentication** mit MSAL  
✅ **Microsoft Graph API** Integration  
✅ **Angular Material** UI  
✅ **Foto-Suche nach Datum**  
✅ **Gruppierung nach Jahren**  
✅ **Vollbild-Ansicht**  
✅ **EXIF-Daten** (Kamera, Datum, Auflösung)  

## Voraussetzungen

- Node.js (Version 18 oder höher)
- npm
- Ein Microsoft-Konto mit OneDrive
- Azure App Registration (siehe Setup)

## Setup

### 1. Azure App Registration erstellen

1. Gehe zu [Azure Portal - App Registrations](https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade)
2. Klicke auf **"New registration"**
3. Fülle die Felder aus:
   - **Name**: `OneDrive On This Day`
   - **Supported account types**: `Personal Microsoft accounts only`
   - **Redirect URI**: `Single-page application (SPA)` → `http://localhost:4200`
4. Klicke auf **"Register"**
5. Kopiere die **Application (client) ID** - diese brauchst du später!

### 2. Installation

```bash
# Dependencies installieren
npm install
```

### 3. App starten

```bash
# Development Server starten
npm start
```

Die App öffnet sich automatisch im Browser unter `http://localhost:4200`

### 4. Konfiguration in der App

1. Beim ersten Start siehst du die Setup-Seite
2. Füge deine **Application (client) ID** ein
3. Klicke auf **"App konfigurieren"**
4. Die Seite lädt neu und du kannst dich anmelden

## Verwendung

1. **Mit Microsoft anmelden** - Autorisiere die App für OneDrive-Zugriff
2. **Datum wählen** - Wähle ein Datum (z.B. heute oder deinen Geburtstag)
3. **Fotos suchen** - Die App durchsucht alle deine OneDrive-Fotos
4. **Ergebnisse ansehen** - Fotos werden nach Jahren gruppiert angezeigt
5. **Foto öffnen** - Klicke auf ein Foto für Vollbild und Details

## Projekt-Struktur

```
src/
├── app/
│   ├── components/
│   │   ├── setup/          # Azure-Setup-Komponente
│   │   ├── login/          # Login-Komponente
│   │   ├── gallery/        # Haupt-Galerie
│   │   └── photo-dialog/   # Vollbild-Dialog
│   ├── services/
│   │   └── onedrive.service.ts  # OneDrive API Service
│   └── app.component.ts    # Haupt-App-Komponente
├── environments/
│   └── environment.ts      # Umgebungs-Konfiguration
├── main.ts                 # App Bootstrap mit MSAL
├── index.html
└── styles.css              # Globale Styles
```

## Technologien

- **Angular 17** (Standalone Components)
- **Angular Material** (UI Components)
- **MSAL Angular** (Microsoft Authentication)
- **Microsoft Graph API** (OneDrive Zugriff)
- **RxJS** (Reactive Programming)
- **TypeScript**

## Berechtigungen

Die App benötigt folgende Microsoft Graph API Berechtigungen:

- `User.Read` - Benutzerinformationen lesen
- `Files.Read` - OneDrive-Dateien lesen
- `Files.Read.All` - Alle OneDrive-Dateien lesen

## Troubleshooting

### "Fehler bei der Authentifizierung"
- Stelle sicher, dass die Client ID korrekt ist
- Prüfe, ob die Redirect URI in Azure exakt `http://localhost:4200` ist
- Lösche Browser-Cache und Cookies

### "Keine Fotos gefunden"
- Die App sucht nur nach .jpg, .jpeg und .png Dateien
- Die Fotos müssen EXIF-Daten mit Aufnahmedatum haben
- Prüfe, ob wirklich Fotos von diesem Tag in OneDrive existieren

### "Network Error"
- Prüfe deine Internetverbindung
- Stelle sicher, dass du OneDrive-Zugriff hast

## Development

```bash
# Dev-Server mit Live-Reload
npm start

# Production Build
npm run build

# Tests ausführen
npm test
```

## Lizenz

MIT

## Autor

Erstellt für persönlichen Gebrauch mit Claude AI
