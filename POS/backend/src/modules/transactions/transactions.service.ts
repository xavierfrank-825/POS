import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
  ) {}

  async create(createTransactionDto: CreateTransactionDto): Promise<Transaction> {
    const transaction = this.transactionRepository.create({
      ...createTransactionDto,
      timestamp: new Date(createTransactionDto.timestamp),
      synced: true,
      offline: false,
    });
    return this.transactionRepository.save(transaction);
  }

  async findAll(startDate?: string, endDate?: string): Promise<Transaction[]> {
    const query = this.transactionRepository.createQueryBuilder('transaction');
    
    if (startDate && endDate) {
      query.where('transaction.timestamp BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    }
    
    return query.orderBy('transaction.timestamp', 'DESC').getMany();
  }

  async findOne(id: string): Promise<Transaction | null> {
    return this.transactionRepository.findOne({ where: { transactionId: id } });
  }
}

