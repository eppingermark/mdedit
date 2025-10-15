# Markdown Editor

Dies ist ein **Übungsprojekt** - ein moderner Markdown-Editor mit React und PHP.

## Installationsanleitung

### Voraussetzungen

- Node.js (v16 oder höher)
- PHP (v8.1 oder höher)
- Composer (optional, für Symfony Backend)

### Installation

1. **Frontend-Abhängigkeiten installieren:**

   ```bash
   cd frontend
   npm install
   ```

2. **Entwicklungsserver starten:**

   **Option A: Einfacher PHP-Server (empfohlen)**

   ```bash
   # Terminal 1 - Backend
   cd backend
   php -S localhost:8000 simple-server.php

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

   **Option B: Symfony Backend**

   ```bash
   cd backend
   composer install
   symfony server:start -d

   cd frontend
   npm run dev
   ```

3. **Browser öffnen:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
