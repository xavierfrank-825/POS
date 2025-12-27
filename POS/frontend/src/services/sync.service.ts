import { db } from '../db/database';
import { SyncQueue, Transaction, Shift, Inventory } from '../types';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class SyncService {
  private isOnline = navigator.onLine;
  private syncInterval: number | null = null;

  constructor() {
    window.addEventListener('online', () => this.handleOnline());
    window.addEventListener('offline', () => this.handleOffline());
    this.startSyncInterval();
  }

  private handleOnline() {
    this.isOnline = true;
    this.syncAll();
  }

  private handleOffline() {
    this.isOnline = false;
  }

  private startSyncInterval() {
    this.syncInterval = window.setInterval(() => {
      if (this.isOnline) {
        this.syncAll();
      }
    }, 30000); // Sync every 30 seconds
  }

  async syncAll() {
    if (!this.isOnline) return;

    try {
      await this.syncTransactions();
      await this.syncShifts();
      await this.syncInventory();
    } catch (error) {
      console.error('Sync error:', error);
    }
  }

  async syncTransactions() {
    const unsynced = await db.transactions.where('synced').equals(false).toArray();
    
    for (const transaction of unsynced) {
      try {
        await this.syncTransaction(transaction);
      } catch (error) {
        await this.addToSyncQueue('transaction', transaction.transactionId, 'create', transaction);
      }
    }
  }

  async syncTransaction(transaction: Transaction) {
    const response = await axios.post(`${API_BASE_URL}/transactions`, {
      ...transaction,
      timestamp: transaction.timestamp.toISOString(),
    });

    if (response.status === 200 || response.status === 201) {
      await db.transactions.update(transaction.id!, { synced: true, offline: false });
      await this.removeFromSyncQueue('transaction', transaction.transactionId);
    }
  }

  async syncShifts() {
    const unsynced = await db.shifts.where('synced').equals(false).toArray();
    
    for (const shift of unsynced) {
      try {
        await axios.post(`${API_BASE_URL}/shifts`, {
          ...shift,
          startTime: shift.startTime.toISOString(),
          endTime: shift.endTime?.toISOString(),
        });
        await db.shifts.update(shift.id!, { synced: true });
      } catch (error) {
        await this.addToSyncQueue('shift', shift.shiftId, 'create', shift);
      }
    }
  }

  async syncInventory() {
    const unsynced = await db.inventory.where('synced').equals(false).toArray();
    
    for (const inventory of unsynced) {
      try {
        await axios.post(`${API_BASE_URL}/inventory`, inventory);
        await db.inventory.update(inventory.id!, { synced: true });
      } catch (error) {
        await this.addToSyncQueue('inventory', inventory.id!.toString(), 'update', inventory);
      }
    }
  }

  private async addToSyncQueue(
    entityType: SyncQueue['entityType'],
    entityId: string,
    operation: SyncQueue['operation'],
    data: any
  ) {
    await db.syncQueue.add({
      entityType,
      entityId,
      operation,
      data,
      timestamp: new Date(),
      retries: 0,
      status: 'pending',
    });
  }

  private async removeFromSyncQueue(entityType: string, entityId: string) {
    const items = await db.syncQueue
      .where('entityType')
      .equals(entityType)
      .and(item => item.entityId === entityId)
      .toArray();
    
    for (const item of items) {
      await db.syncQueue.delete(item.id!);
    }
  }

  isConnected() {
    return this.isOnline;
  }
}

export const syncService = new SyncService();

