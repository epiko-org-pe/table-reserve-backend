import { Table } from '../tables/table.entity';
import { Reservation } from '../reservations/reservation.entity';
export declare class Restaurant {
    id: number;
    name: string;
    description: string;
    address: string;
    capacity: number;
    tables: Table[];
    reservations: Reservation[];
}
