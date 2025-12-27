import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pump } from './pump.entity';

@Injectable()
export class PumpsService {
  constructor(
    @InjectRepository(Pump)
    private pumpRepository: Repository<Pump>,
  ) {}

  async findAll(): Promise<Pump[]> {
    return this.pumpRepository.find();
  }

  async findOne(pumpNumber: number): Promise<Pump> {
    return this.pumpRepository.findOne({ where: { pumpNumber } });
  }

  async updateStatus(pumpNumber: number, status: string, data?: Partial<Pump>): Promise<Pump> {
    let pump = await this.findOne(pumpNumber);
    
    if (!pump) {
      pump = this.pumpRepository.create({ pumpNumber, status, ...data });
    } else {
      Object.assign(pump, { status, ...data });
    }
    
    return this.pumpRepository.save(pump);
  }
}

