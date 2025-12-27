import { Controller, Post, Body } from '@nestjs/common';
import { SyncService } from './sync.service';

@Controller('api/sync')
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Post('batch')
  syncBatch(@Body() syncData: any) {
    return this.syncService.syncBatch(syncData);
  }
}

