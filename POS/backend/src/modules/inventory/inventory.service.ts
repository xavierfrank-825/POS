import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from './inventory.entity';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private inventoryRepository: Repository<Inventory>,
  ) {}

  async create(createInventoryDto: any): Promise<Inventory> {
    const inventory = this.inventoryRepository.create(createInventoryDto);
    return this.inventoryRepository.save(inventory);
  }

  async findAll(): Promise<Inventory[]> {
    return this.inventoryRepository.find();
  }

  async update(fuelType: string, stockLitres: number): Promise<Inventory> {
    let inventory = await this.inventoryRepository.findOne({ where: { fuelType } });
    
    if (!inventory) {
      inventory = this.inventoryRepository.create({ fuelType, stockLitres });
    } else {
      inventory.stockLitres = stockLitres;
    }
    
    return this.inventoryRepository.save(inventory);
  }
}

