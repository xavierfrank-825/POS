import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { PumpsService } from './pumps.service';

@Controller('api/pumps')
export class PumpsController {
  constructor(private readonly pumpsService: PumpsService) {}

  @Get()
  findAll() {
    return this.pumpsService.findAll();
  }

  @Get(':pumpNumber')
  findOne(@Param('pumpNumber') pumpNumber: number) {
    return this.pumpsService.findOne(pumpNumber);
  }

  @Patch(':pumpNumber')
  update(@Param('pumpNumber') pumpNumber: number, @Body() updateData: any) {
    return this.pumpsService.updateStatus(pumpNumber, updateData.status, updateData);
  }
}

