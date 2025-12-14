# 🚀 GitHub Setup Anleitung

## ✅ Was bereits erledigt ist:
- Git Repository initialisiert
- Alle Dateien committed
- Bereit zum Push zu GitHub

## 📦 Nächste Schritte:

### 1. GitHub Repository erstellen
1. Gehe zu https://github.com/new
2. Repository Name: `onedrive-onthisday`
3. Beschreibung: `Angular app for OneDrive "On This Day" feature`
4. Visibility: **Private** (empfohlen)
5. **NICHT** "Initialize with README" ankreuzen
6. Klick auf **"Create repository"**

### 2. Repository URL kopieren
Nach dem Erstellen zeigt GitHub dir diese Befehle:

```bash
git remote add origin https://github.com/DEIN-USERNAME/onedrive-onthisday.git
git branch -M main
git push -u origin main
```

**WICHTIG:** Ersetze `DEIN-USERNAME` mit deinem GitHub-Benutzernamen!

### 3. Projekt hochladen
Führe diese Befehle im Projekt-Verzeichnis aus:

```bash
cd /mnt/user-data/outputs/onedrive-onthisday-angular

# Remote hinzufügen (PASSE DIE URL AN!)
git remote add origin https://github.com/DEIN-USERNAME/onedrive-onthisday.git

# Branch umbenennen zu main
git branch -M main

# Zu GitHub pushen
git push -u origin main
```

### 4. Claude Project mit GitHub verbinden

1. Gehe zu https://claude.ai/projects
2. Klicke auf dein Projekt "OneDrive On This Day"
3. Klicke auf **"Settings"** oder das Zahnrad-Symbol
4. Suche nach **"GitHub Integration"** oder **"Connect to GitHub"**
5. Autorisiere Claude für GitHub-Zugriff
6. Wähle dein Repository `onedrive-onthisday` aus

### 5. Project Knowledge hinzufügen

In deinem Claude Project kannst du zusätzlich hinzufügen:

**Dokumente:**
- README.md (erklärt das Projekt)
- QUICKSTART.md (Schnellstart-Anleitung)

**Instructions für Claude:**
```
This is an Angular 17 application that finds OneDrive photos from the same date across all years.

Key technologies:
- Angular 17 with standalone components
- MSAL Angular for Microsoft authentication
- Microsoft Graph API for OneDrive access
- Angular Material for UI

The app requires an Azure App Registration with:
- Client ID
- Redirect URI: http://localhost:4200
- Permissions: User.Read, Files.Read, Files.Read.All

When helping with this project:
- Follow Angular best practices
- Use standalone components
- Maintain TypeScript strict mode
- Use Angular Material components
- Handle MSAL authentication properly
```

## 🎯 Nach dem Setup

Sobald alles verbunden ist, kannst du in deinem Claude Project:
- ✅ Code mit Claude besprechen
- ✅ Features hinzufügen lassen
- ✅ Bugs fixen
- ✅ Code-Reviews machen
- ✅ Commits direkt pushen

## 🔄 Workflow

```
1. Ändere Code in Claude Project
2. Claude erstellt/ändert Dateien
3. Claude committed zu GitHub
4. Du ziehst Changes lokal: git pull
5. Teste die App: npm start
```

## ⚠️ Wichtige Hinweise

- **Client ID nicht committen!** (wird in localStorage gespeichert)
- **node_modules/** ist bereits in .gitignore
- Persönliche Konfiguration bleibt lokal

Viel Erfolg! 🎉
