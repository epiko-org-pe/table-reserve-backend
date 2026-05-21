import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';

export class CreateRestaurantDto {
  @IsNotEmpty()
  name: string;

  @IsString()
  description: string;

  @IsString()
  address: string;

  @IsNumber()
  @Min(1)
  capacity: number;
}
