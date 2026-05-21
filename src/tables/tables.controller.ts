import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TablesService } from './tables.service';
import { CreateTableDto } from './dto/create-table.dto';
import { Table } from './table.entity';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('tables')
export class TablesController {
  constructor(private readonly tablesService: TablesService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() dto: CreateTableDto): Promise<Table> {
    return this.tablesService.create(dto);
  }

  @Get('restaurant/:restaurantId')
  findByRestaurant(@Param('restaurantId') id: string): Promise<Table[]> {
    return this.tablesService.findByRestaurant(+id);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Table> {
    return this.tablesService.findById(+id);
  }

  @Patch(':id/availability')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  updateAvailability(@Param('id') id: string, @Body('is_available') available: boolean): Promise<Table> {
    return this.tablesService.updateAvailability(+id, available);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string): Promise<void> {
    return this.tablesService.remove(+id);
  }
}
