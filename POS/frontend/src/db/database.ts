import Dexie, { Table } from 'dexie';
import { Transaction, Pump, Shift, Inventory, SyncQueue } from '../types';

export class POSDatabase extends Dexie {
  transactions!: Table<Transaction>;
  pumps!: Table<Pump>;
  shifts!: Table<Shift>;
  inventory!: Table<Inventory>;
  syncQueue!: Table<SyncQueue>;

  constructor() {
    super('POSDatabase');
    this.version(1).stores({
      transactions: '++id, transactionId, pumpId, timestamp, synced',
      pumps: '++id, pumpNumber, status',
      shifts: '++id, shiftId, startTime, endTime, synced',
      inventory: '++id, fuelType, timestamp',
      syncQueue: '++id, entityType, entityId, [entityType+entityId], operation, timestamp, retries',
    });
  }
}

export const db = new POSDatabase();

