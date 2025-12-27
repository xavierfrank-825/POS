export interface Transaction {
  id?: number;
  transactionId: string;
  pumpId: number;
  fuelType: string;
  litres: number;
  pricePerLitre: number;
  totalAmount: number;
  paymentMethod: 'cash' | 'card' | 'deferred_card';
  paymentStatus: 'pending' | 'approved' | 'failed';
  timestamp: Date;
  synced: boolean;
  receiptPrinted: boolean;
  offline: boolean;
}

export interface Pump {
  id?: number;
  pumpNumber: number;
  status: 'idle' | 'authorized' | 'dispensing' | 'completed' | 'error';
  currentTransactionId?: string;
  fuelType?: string;
  litresDispensed?: number;
  lastUpdated: Date;
}

export interface Shift {
  id?: number;
  shiftId: string;
  userId: string;
  userName: string;
  startTime: Date;
  endTime?: Date;
  cashIn: number;
  cashOut: number;
  transactions: string[];
  synced: boolean;
}

export interface Inventory {
  id?: number;
  fuelType: string;
  stockLitres: number;
  lastUpdated: Date;
  synced: boolean;
}

export interface SyncQueue {
  id?: number;
  entityType: 'transaction' | 'shift' | 'inventory';
  entityId: string;
  operation: 'create' | 'update' | 'delete';
  data: any;
  timestamp: Date;
  retries: number;
  status: 'pending' | 'syncing' | 'synced' | 'failed';
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'manager' | 'cashier';
  name: string;
}

