// Shared types between frontend and backend
export interface Transaction {
  id?: string | number;
  transactionId: string;
  pumpId: number;
  fuelType: string;
  litres: number;
  pricePerLitre: number;
  totalAmount: number;
  paymentMethod: 'cash' | 'card' | 'deferred_card';
  paymentStatus: 'pending' | 'approved' | 'failed';
  timestamp: Date | string;
  synced: boolean;
  receiptPrinted: boolean;
  offline: boolean;
}

export interface Pump {
  id?: string | number;
  pumpNumber: number;
  status: 'idle' | 'authorized' | 'dispensing' | 'completed' | 'error';
  currentTransactionId?: string;
  fuelType?: string;
  litresDispensed?: number;
  lastUpdated: Date | string;
}

export interface Shift {
  id?: string | number;
  shiftId: string;
  userId: string;
  userName: string;
  startTime: Date | string;
  endTime?: Date | string;
  cashIn: number;
  cashOut: number;
  transactions: string[];
  synced: boolean;
}

export interface Inventory {
  id?: string | number;
  fuelType: string;
  stockLitres: number;
  lastUpdated: Date | string;
  synced: boolean;
}

