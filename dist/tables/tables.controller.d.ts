import { TablesService } from './tables.service';
import { CreateTableDto } from './dto/create-table.dto';
import { Table } from './table.entity';
export declare class TablesController {
    private readonly tablesService;
    constructor(tablesService: TablesService);
    create(dto: CreateTableDto): Promise<Table>;
    findByRestaurant(id: string): Promise<Table[]>;
    findOne(id: string): Promise<Table>;
    updateAvailability(id: string, available: boolean): Promise<Table>;
    remove(id: string): Promise<void>;
}
