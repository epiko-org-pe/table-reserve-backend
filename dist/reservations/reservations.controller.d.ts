import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation, ReservationStatus } from './reservation.entity';
export declare class ReservationsController {
    private readonly reservationsService;
    constructor(reservationsService: ReservationsService);
    create(req: any, dto: CreateReservationDto): Promise<Reservation>;
    getMyReservations(req: any): Promise<Reservation[]>;
    getRestaurantReservations(id: string): Promise<Reservation[]>;
    updateStatus(id: string, status: ReservationStatus): Promise<Reservation>;
}
