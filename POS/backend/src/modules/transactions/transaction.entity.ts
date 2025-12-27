import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  transactionId: string;

  @Column()
  pumpId: number;

  @Column()
  fuelType: string;

  @Column('decimal', { precision: 10, scale: 2 })
  litres: number;

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerLitre: number;

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column()
  paymentMethod: string;

  @Column()
  paymentStatus: string;

  @CreateDateColumn()
  timestamp: Date;

  @Column({ default: false })
  synced: boolean;

  @Column({ default: false })
  receiptPrinted: boolean;

  @Column({ default: false })
  offline: boolean;
}

