import { Controller, Get, Post, Body, Param, Patch, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation, ReservationStatus } from './reservation.entity';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('reservations')
@UseGuards(AuthGuard('jwt'))
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateReservationDto): Promise<Reservation> {
    return this.reservationsService.create(req.user.id, dto);
  }

  @Get('mine')
  getMyReservations(@Req() req): Promise<Reservation[]> {
    return this.reservationsService.findByUser(req.user.id);
  }

  @Get('restaurant/:restaurantId')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  getRestaurantReservations(@Param('restaurantId') id: string): Promise<Reservation[]> {
    return this.reservationsService.findByRestaurant(+id);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: ReservationStatus,
  ): Promise<Reservation> {
    return this.reservationsService.updateStatus(+id, status);
  }
}
