import { IsNumber, Min, IsBoolean, IsOptional } from 'class-validator';

export class CreateTableDto {
  @IsNumber()
  restaurant_id: number;

  @IsNumber()
  @Min(1)
  capacity: number;

  @IsOptional()
  @IsBoolean()
  is_available?: boolean;
}
