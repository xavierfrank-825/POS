import { db } from '../db/database';
import { Transaction } from '../types';
import { syncService } from './sync.service';
import { v4 as uuidv4 } from 'uuid';

class TransactionService {
  async createTransaction(data: Omit<Transaction, 'id' | 'transactionId' | 'synced' | 'timestamp'>): Promise<Transaction> {
    const transaction: Transaction = {
      ...data,
      transactionId: uuidv4(),
      timestamp: new Date(),
      synced: false,
      offline: !syncService.isConnected(),
      receiptPrinted: false,
    };

    const id = await db.transactions.add(transaction);
    const created = await db.transactions.get(id);
    
    if (syncService.isConnected()) {
      try {
        await syncService.syncTransaction(created!);
      } catch (error) {
        console.error('Failed to sync transaction:', error);
      }
    }

    return created!;
  }

  async getTransaction(transactionId: string): Promise<Transaction | undefined> {
    return await db.transactions.where('transactionId').equals(transactionId).first();
  }

  async getTransactionsByDate(startDate: Date, endDate: Date): Promise<Transaction[]> {
    const allTransactions = await db.transactions.toArray();
    return allTransactions.filter(t => {
      const transactionDate = new Date(t.timestamp);
      return transactionDate >= startDate && transactionDate <= endDate;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  async updateTransaction(transactionId: string, updates: Partial<Transaction>): Promise<void> {
    const transaction = await this.getTransaction(transactionId);
    if (transaction && transaction.id) {
      await db.transactions.update(transaction.id, updates);
    }
  }

  async markReceiptPrinted(transactionId: string) {
    const transaction = await this.getTransaction(transactionId);
    if (transaction) {
      await db.transactions.update(transaction.id!, { receiptPrinted: true });
    }
  }
}

export const transactionService = new TransactionService();

