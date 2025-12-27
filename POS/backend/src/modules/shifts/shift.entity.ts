import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('shifts')
export class Shift {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  shiftId: string;

  @Column()
  userId: string;

  @Column()
  userName: string;

  @Column()
  startTime: Date;

  @Column({ nullable: true })
  endTime: Date;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  cashIn: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  cashOut: number;

  @Column('simple-array', { nullable: true })
  transactions: string[];

  @Column({ default: true })
  synced: boolean;

  @CreateDateColumn()
  createdAt: Date;
}

