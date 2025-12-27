import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const db = new Database('./local-pos.db');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    transactionId TEXT UNIQUE,
    pumpId INTEGER,
    fuelType TEXT,
    litres REAL,
    pricePerLitre REAL,
    totalAmount REAL,
    paymentMethod TEXT,
    paymentStatus TEXT,
    timestamp TEXT,
    synced INTEGER DEFAULT 0,
    receiptPrinted INTEGER DEFAULT 0,
    offline INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS pumps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pumpNumber INTEGER UNIQUE,
    status TEXT,
    currentTransactionId TEXT,
    fuelType TEXT,
    litresDispensed REAL,
    lastUpdated TEXT
  );

  CREATE TABLE IF NOT EXISTS shifts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shiftId TEXT UNIQUE,
    userId TEXT,
    userName TEXT,
    startTime TEXT,
    endTime TEXT,
    cashIn REAL,
    cashOut REAL,
    synced INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fuelType TEXT,
    stockLitres REAL,
    lastUpdated TEXT,
    synced INTEGER DEFAULT 0
  );
`);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', offline: true });
});

app.post('/api/transactions', (req, res) => {
  const stmt = db.prepare(`
    INSERT INTO transactions (
      transactionId, pumpId, fuelType, litres, pricePerLitre,
      totalAmount, paymentMethod, paymentStatus, timestamp, offline
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    req.body.transactionId,
    req.body.pumpId,
    req.body.fuelType,
    req.body.litres,
    req.body.pricePerLitre,
    req.body.totalAmount,
    req.body.paymentMethod,
    req.body.paymentStatus,
    new Date().toISOString(),
    1
  );
  
  res.json({ id: result.lastInsertRowid, ...req.body });
});

app.get('/api/transactions', (req, res) => {
  const stmt = db.prepare('SELECT * FROM transactions ORDER BY timestamp DESC');
  res.json(stmt.all());
});

app.get('/api/pumps', (req, res) => {
  const stmt = db.prepare('SELECT * FROM pumps');
  res.json(stmt.all());
});

app.post('/api/pumps', (req, res) => {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO pumps (
      pumpNumber, status, currentTransactionId, fuelType, litresDispensed, lastUpdated
    ) VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  stmt.run(
    req.body.pumpNumber,
    req.body.status,
    req.body.currentTransactionId || null,
    req.body.fuelType || null,
    req.body.litresDispensed || null,
    new Date().toISOString()
  );
  
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Local offline server running on http://localhost:${PORT}`);
});

