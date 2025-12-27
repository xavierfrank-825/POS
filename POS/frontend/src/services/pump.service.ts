import { db } from '../db/database';
import { Pump } from '../types';

class PumpService {
  async getPumps(): Promise<Pump[]> {
    return await db.pumps.toArray();
  }

  async getPump(pumpNumber: number): Promise<Pump | undefined> {
    return await db.pumps.where('pumpNumber').equals(pumpNumber).first();
  }

  async updatePumpStatus(pumpNumber: number, status: Pump['status'], data?: Partial<Pump>) {
    const pump = await this.getPump(pumpNumber);
    if (pump) {
      await db.pumps.update(pump.id!, {
        status,
        lastUpdated: new Date(),
        ...data,
      });
    } else {
      await db.pumps.add({
        pumpNumber,
        status,
        lastUpdated: new Date(),
        ...data,
      });
    }
  }

  async authorizePump(pumpNumber: number, transactionId: string, fuelType: string) {
    await this.updatePumpStatus(pumpNumber, 'authorized', {
      currentTransactionId: transactionId,
      fuelType,
    });
  }

  async startDispensing(pumpNumber: number, litres: number) {
    await this.updatePumpStatus(pumpNumber, 'dispensing', {
      litresDispensed: litres,
    });
  }

  async completePump(pumpNumber: number) {
    await this.updatePumpStatus(pumpNumber, 'completed');
  }

  async resetPump(pumpNumber: number) {
    await this.updatePumpStatus(pumpNumber, 'idle', {
      currentTransactionId: undefined,
      fuelType: undefined,
      litresDispensed: undefined,
    });
  }
}

export const pumpService = new PumpService();

