import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Table } from './table.entity';
import { CreateTableDto } from './dto/create-table.dto';

@Injectable()
export class TablesService {
  constructor(
    @InjectRepository(Table)
    private tablesRepository: Repository<Table>,
  ) {}

  async create(dto: CreateTableDto): Promise<Table> {
    const table = this.tablesRepository.create(dto);
    return this.tablesRepository.save(table);
  }

  async findByRestaurant(restaurantId: number): Promise<Table[]> {
    return this.tablesRepository.find({ where: { restaurant_id: restaurantId } });
  }

  async findById(id: number): Promise<Table> {
    const table = await this.tablesRepository.findOne({ where: { id } });
    if (!table) throw new NotFoundException('Table not found');
    return table;
  }

  async updateAvailability(id: number, is_available: boolean): Promise<Table> {
    await this.tablesRepository.update(id, { is_available });
    return this.findById(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.tablesRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException('Table not found');
  }
}
