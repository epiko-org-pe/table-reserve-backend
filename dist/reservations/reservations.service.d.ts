import { Repository } from 'typeorm';
import { Reservation, ReservationStatus } from './reservation.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { TablesService } from '../tables/tables.service';
import { RestaurantsService } from '../restaurants/restaurants.service';
export declare class ReservationsService {
    private reservationsRepository;
    private tablesService;
    private restaurantsService;
    constructor(reservationsRepository: Repository<Reservation>, tablesService: TablesService, restaurantsService: RestaurantsService);
    create(userId: number, dto: CreateReservationDto): Promise<Reservation>;
    findByUser(userId: number): Promise<Reservation[]>;
    findByRestaurant(restaurantId: number): Promise<Reservation[]>;
    updateStatus(id: number, status: ReservationStatus): Promise<Reservation>;
}
