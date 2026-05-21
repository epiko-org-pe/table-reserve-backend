import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reservation, ReservationStatus } from './reservation.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { TablesService } from '../tables/tables.service';
import { RestaurantsService } from '../restaurants/restaurants.service';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private reservationsRepository: Repository<Reservation>,
    private tablesService: TablesService,
    private restaurantsService: RestaurantsService,
  ) {}

  async create(userId: number, dto: CreateReservationDto): Promise<Reservation> {
    const table = await this.tablesService.findById(dto.table_id);
    if (!table.is_available) throw new BadRequestException('Table is not available');

    await this.restaurantsService.findById(dto.restaurant_id);

    const existing = await this.reservationsRepository.findOne({
      where: {
        table_id: dto.table_id,
        date: dto.date,
        time: dto.time,
        status: ReservationStatus.PENDING,
      },
    });
    if (existing) throw new BadRequestException('Table already reserved at that time');

    const reservation = this.reservationsRepository.create({
      user_id: userId,
      restaurant_id: dto.restaurant_id,
      table_id: dto.table_id,
      date: dto.date,
      time: dto.time,
      status: ReservationStatus.PENDING,
    });

    return this.reservationsRepository.save(reservation);
  }

  async findByUser(userId: number): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      where: { user_id: userId },
      relations: ['restaurant', 'table'],
      order: { date: 'DESC' },
    });
  }

  async findByRestaurant(restaurantId: number): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      where: { restaurant_id: restaurantId },
      relations: ['user', 'table'],
      order: { date: 'DESC' },
    });
  }

  async updateStatus(id: number, status: ReservationStatus): Promise<Reservation> {
    const reservation = await this.reservationsRepository.findOne({ where: { id } });
    if (!reservation) throw new NotFoundException('Reservation not found');

    reservation.status = status;
    return this.reservationsRepository.save(reservation);
  }
}
