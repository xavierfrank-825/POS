import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('inventory')
export class Inventory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fuelType: string;

  @Column('decimal', { precision: 10, scale: 2 })
  stockLitres: number;

  @UpdateDateColumn()
  lastUpdated: Date;

  @Column({ default: true })
  synced: boolean;
}

