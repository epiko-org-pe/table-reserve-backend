import { Repository } from 'typeorm';
import { Restaurant } from './restaurant.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
export declare class RestaurantsService {
    private restaurantsRepository;
    constructor(restaurantsRepository: Repository<Restaurant>);
    create(dto: CreateRestaurantDto): Promise<Restaurant>;
    findAll(): Promise<Restaurant[]>;
    findById(id: number): Promise<Restaurant>;
    update(id: number, dto: Partial<CreateRestaurantDto>): Promise<Restaurant>;
    remove(id: number): Promise<void>;
}
