import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { InventoryService } from './inventory.service';

@Controller('api/inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  create(@Body() createInventoryDto: any) {
    return this.inventoryService.create(createInventoryDto);
  }

  @Get()
  findAll() {
    return this.inventoryService.findAll();
  }

  @Patch(':fuelType')
  update(@Param('fuelType') fuelType: string, @Body() updateData: any) {
    return this.inventoryService.update(fuelType, updateData.stockLitres);
  }
}

