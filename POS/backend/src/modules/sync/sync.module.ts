import { Module } from '@nestjs/common';
import { SyncController } from './sync.controller';
import { SyncService } from './sync.service';
import { TransactionsModule } from '../transactions/transactions.module';
import { ShiftsModule } from '../shifts/shifts.module';
import { InventoryModule } from '../inventory/inventory.module';

@Module({
  imports: [TransactionsModule, ShiftsModule, InventoryModule],
  controllers: [SyncController],
  providers: [SyncService],
})
export class SyncModule {}

