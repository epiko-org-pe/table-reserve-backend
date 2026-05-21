import { IsNumber, IsString, Matches } from 'class-validator';

export class CreateReservationDto {
  @IsNumber()
  restaurant_id: number;

  @IsNumber()
  table_id: number;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Date must be in YYYY-MM-DD format' })
  date: string;

  @IsString()
  @Matches(/^\d{2}:\d{2}$/, { message: 'Time must be in HH:MM format' })
  time: string;
}
