import { Repository } from 'typeorm';
import { Table } from './table.entity';
import { CreateTableDto } from './dto/create-table.dto';
export declare class TablesService {
    private tablesRepository;
    constructor(tablesRepository: Repository<Table>);
    create(dto: CreateTableDto): Promise<Table>;
    findByRestaurant(restaurantId: number): Promise<Table[]>;
    findById(id: number): Promise<Table>;
    updateAvailability(id: number, is_available: boolean): Promise<Table>;
    remove(id: number): Promise<void>;
}
