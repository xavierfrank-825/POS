# Petrol Pump POS System

A comprehensive offline-first POS system for UK petrol stations with 5 pumps.

## Features

- ✅ Full offline capability
- ✅ Automatic sync when online
- ✅ 5 pump management
- ✅ Receipt printing
- ✅ Shift management
- ✅ Reports & analytics
- ✅ UK VAT compliance

## Setup

1. Install dependencies:
```bash
npm run install:all
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Start backend:
```bash
npm run dev:backend
```

4. Start frontend:
```bash
npm run dev:frontend
```

5. (Optional) Start local offline server:
```bash
npm run dev:local
```

## Tech Stack

- Frontend: React + Vite + Electron
- Backend: NestJS + PostgreSQL
- Local Storage: IndexedDB (Dexie) + SQLite
- Sync Engine: Custom offline-first sync

