import { Injectable } from '@nestjs/common';
import { TransactionsService } from '../transactions/transactions.service';
import { ShiftsService } from '../shifts/shifts.service';
import { InventoryService } from '../inventory/inventory.service';

@Injectable()
export class SyncService {
  constructor(
    private transactionsService: TransactionsService,
    private shiftsService: ShiftsService,
    private inventoryService: InventoryService,
  ) {}

  async syncBatch(syncData: {
    transactions?: any[];
    shifts?: any[];
    inventory?: any[];
  }) {
    const results = {
      transactions: [],
      shifts: [],
      inventory: [],
    };

    if (syncData.transactions) {
      for (const transaction of syncData.transactions) {
        try {
          const result = await this.transactionsService.create(transaction);
          results.transactions.push(result);
        } catch (error) {
          console.error('Failed to sync transaction:', error);
        }
      }
    }

    if (syncData.shifts) {
      for (const shift of syncData.shifts) {
        try {
          const result = await this.shiftsService.create(shift);
          results.shifts.push(result);
        } catch (error) {
          console.error('Failed to sync shift:', error);
        }
      }
    }

    if (syncData.inventory) {
      for (const inv of syncData.inventory) {
        try {
          const result = await this.inventoryService.create(inv);
          results.inventory.push(result);
        } catch (error) {
          console.error('Failed to sync inventory:', error);
        }
      }
    }

    return results;
  }
}

