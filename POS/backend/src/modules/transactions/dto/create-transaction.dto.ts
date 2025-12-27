import { IsString, IsNumber, IsEnum, IsDateString, IsOptional, IsBoolean } from 'class-validator';

export class CreateTransactionDto {
  @IsString()
  transactionId: string;

  @IsNumber()
  pumpId: number;

  @IsString()
  fuelType: string;

  @IsNumber()
  litres: number;

  @IsNumber()
  pricePerLitre: number;

  @IsNumber()
  totalAmount: number;

  @IsEnum(['cash', 'card', 'deferred_card'])
  paymentMethod: string;

  @IsEnum(['pending', 'approved', 'failed'])
  paymentStatus: string;

  @IsDateString()
  timestamp: string;

  @IsOptional()
  @IsBoolean()
  synced?: boolean;

  @IsOptional()
  @IsBoolean()
  receiptPrinted?: boolean;

  @IsOptional()
  @IsBoolean()
  offline?: boolean;
}

