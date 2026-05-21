import { Restaurant } from '../restaurants/restaurant.entity';
import { Reservation } from '../reservations/reservation.entity';
export declare class Table {
    id: number;
    restaurant_id: number;
    capacity: number;
    is_available: boolean;
    restaurant: Restaurant;
    reservations: Reservation[];
}
