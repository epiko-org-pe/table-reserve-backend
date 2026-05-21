import { Reservation } from '../reservations/reservation.entity';
export declare enum UserRole {
    CUSTOMER = "CUSTOMER",
    ADMIN = "ADMIN"
}
export declare class User {
    id: number;
    name: string;
    email: string;
    password_hash: string;
    role: UserRole;
    reservations: Reservation[];
}
