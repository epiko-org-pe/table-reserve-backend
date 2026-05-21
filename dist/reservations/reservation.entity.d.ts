import { User } from '../users/user.entity';
import { Restaurant } from '../restaurants/restaurant.entity';
import { Table } from '../tables/table.entity';
export declare enum ReservationStatus {
    PENDING = "PENDING",
    CONFIRMED = "CONFIRMED",
    CANCELLED = "CANCELLED"
}
export declare class Reservation {
    id: number;
    user_id: number;
    restaurant_id: number;
    table_id: number;
    date: string;
    time: string;
    status: ReservationStatus;
    user: User;
    restaurant: Restaurant;
    table: Table;
}
