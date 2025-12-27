# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL (for backend)
- Git

## Installation Steps

### 1. Install Dependencies

```bash
# Install all workspace dependencies
npm run install:all

# Or install individually
cd frontend && npm install
cd ../backend && npm install
cd ../local-server && npm install
```

### 2. Database Setup

#### PostgreSQL (Backend)

```bash
# Create database
createdb pos_db

# Or using psql
psql -U postgres
CREATE DATABASE pos_db;
```

The backend will automatically create tables on first run (synchronize: true in development).

#### SQLite (Local Server)

The local server will automatically create `local-pos.db` on first run.

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Backend
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=pos_db

# Frontend
VITE_API_URL=http://localhost:3000/api
VITE_LOCAL_SERVER_URL=http://localhost:3001/api

# Station Info
VITE_STATION_NAME=Your Petrol Station
VITE_STATION_ADDRESS=123 Main St, City, UK
VITE_VAT_NUMBER=GB123456789
```

### 4. Running the Application

#### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Local Offline Server (Optional):**
```bash
cd local-server
npm run dev
```

#### Production Build

```bash
# Build all
npm run build

# Start backend
cd backend && npm run start:prod

# Serve frontend
cd frontend && npm run preview
```

### 5. Electron Desktop App

```bash
cd frontend
npm run electron:dev
```

## Project Structure

```
POS/
├── frontend/          # React + Vite frontend
├── backend/           # NestJS backend
├── local-server/      # Offline SQLite server
├── shared/            # Shared types
└── docs/              # Documentation
```

## Features

- ✅ Offline-first architecture
- ✅ Automatic sync when online
- ✅ 5 pump management
- ✅ Receipt printing
- ✅ Shift management
- ✅ Reports & analytics
- ✅ UK VAT compliance

## Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists

### Port Conflicts

- Backend: Change port in `backend/src/main.ts`
- Frontend: Change port in `frontend/vite.config.ts`
- Local Server: Change port in `local-server/src/index.ts`

### Sync Issues

- Check network connectivity
- Verify API URL in `.env`
- Check browser console for errors

