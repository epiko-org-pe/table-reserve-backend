"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const reservation_entity_1 = require("./reservation.entity");
const tables_service_1 = require("../tables/tables.service");
const restaurants_service_1 = require("../restaurants/restaurants.service");
let ReservationsService = class ReservationsService {
    constructor(reservationsRepository, tablesService, restaurantsService) {
        this.reservationsRepository = reservationsRepository;
        this.tablesService = tablesService;
        this.restaurantsService = restaurantsService;
    }
    async create(userId, dto) {
        const table = await this.tablesService.findById(dto.table_id);
        if (!table.is_available)
            throw new common_1.BadRequestException('Table is not available');
        await this.restaurantsService.findById(dto.restaurant_id);
        const existing = await this.reservationsRepository.findOne({
            where: {
                table_id: dto.table_id,
                date: dto.date,
                time: dto.time,
                status: reservation_entity_1.ReservationStatus.PENDING,
            },
        });
        if (existing)
            throw new common_1.BadRequestException('Table already reserved at that time');
        const reservation = this.reservationsRepository.create({
            user_id: userId,
            restaurant_id: dto.restaurant_id,
            table_id: dto.table_id,
            date: dto.date,
            time: dto.time,
            status: reservation_entity_1.ReservationStatus.PENDING,
        });
        return this.reservationsRepository.save(reservation);
    }
    async findByUser(userId) {
        return this.reservationsRepository.find({
            where: { user_id: userId },
            relations: ['restaurant', 'table'],
            order: { date: 'DESC' },
        });
    }
    async findByRestaurant(restaurantId) {
        return this.reservationsRepository.find({
            where: { restaurant_id: restaurantId },
            relations: ['user', 'table'],
            order: { date: 'DESC' },
        });
    }
    async updateStatus(id, status) {
        const reservation = await this.reservationsRepository.findOne({ where: { id } });
        if (!reservation)
            throw new common_1.NotFoundException('Reservation not found');
        reservation.status = status;
        return this.reservationsRepository.save(reservation);
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(reservation_entity_1.Reservation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        tables_service_1.TablesService,
        restaurants_service_1.RestaurantsService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map