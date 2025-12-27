import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('pumps')
export class Pump {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  pumpNumber: number;

  @Column()
  status: string;

  @Column({ nullable: true })
  currentTransactionId: string;

  @Column({ nullable: true })
  fuelType: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  litresDispensed: number;

  @UpdateDateColumn()
  lastUpdated: Date;
}

