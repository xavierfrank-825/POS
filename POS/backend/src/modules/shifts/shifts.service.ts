import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shift } from './shift.entity';

@Injectable()
export class ShiftsService {
  constructor(
    @InjectRepository(Shift)
    private shiftRepository: Repository<Shift>,
  ) {}

  async create(createShiftDto: any): Promise<Shift> {
    const shift = this.shiftRepository.create({
      ...createShiftDto,
      startTime: new Date(createShiftDto.startTime),
      endTime: createShiftDto.endTime ? new Date(createShiftDto.endTime) : null,
    });
    return this.shiftRepository.save(shift);
  }

  async findAll(): Promise<Shift[]> {
    return this.shiftRepository.find({ order: { startTime: 'DESC' } });
  }

  async findOne(shiftId: string): Promise<Shift> {
    return this.shiftRepository.findOne({ where: { shiftId } });
  }
}

