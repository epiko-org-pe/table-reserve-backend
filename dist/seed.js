"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const users_service_1 = require("./users/users.service");
const restaurants_service_1 = require("./restaurants/restaurants.service");
const tables_service_1 = require("./tables/tables.service");
const user_entity_1 = require("./users/user.entity");
async function seed() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const usersService = app.get(users_service_1.UsersService);
    const restaurantsService = app.get(restaurants_service_1.RestaurantsService);
    const tablesService = app.get(tables_service_1.TablesService);
    const admin = await usersService.create({
        name: 'Admin',
        email: 'admin@email.com',
        password: 'admin123',
        role: user_entity_1.UserRole.ADMIN,
    });
    console.log('Admin user created:', admin.email);
    const customer = await usersService.create({
        name: 'Juan Perez',
        email: 'juan@email.com',
        password: '123456',
    });
    console.log('Customer user created:', customer.email);
    const restaurantDto = {
        name: 'La Trattoria',
        description: 'Auténtica cocina italiana con ingredientes frescos.',
        address: 'Av. Principal 123, Centro',
        capacity: 50,
    };
    const restaurant = await restaurantsService.create(restaurantDto);
    const tablesData = [
        { restaurant_id: restaurant.id, capacity: 2 },
        { restaurant_id: restaurant.id, capacity: 2 },
        { restaurant_id: restaurant.id, capacity: 4 },
        { restaurant_id: restaurant.id, capacity: 4 },
        { restaurant_id: restaurant.id, capacity: 6 },
        { restaurant_id: restaurant.id, capacity: 6 },
        { restaurant_id: restaurant.id, capacity: 8 },
    ];
    for (const t of tablesData) {
        await tablesService.create(t);
    }
    console.log(`Restaurant "${restaurant.name}" created with ${tablesData.length} tables`);
    const restaurant2 = await restaurantsService.create({
        name: 'Sushi Master',
        description: 'El mejor sushi de la ciudad, pescado fresco diario.',
        address: 'Calle del Mar 45, Zona Rosa',
        capacity: 30,
    });
    const tables2 = [
        { restaurant_id: restaurant2.id, capacity: 2 },
        { restaurant_id: restaurant2.id, capacity: 4 },
        { restaurant_id: restaurant2.id, capacity: 4 },
        { restaurant_id: restaurant2.id, capacity: 6 },
    ];
    for (const t of tables2) {
        await tablesService.create(t);
    }
    console.log(`Restaurant "${restaurant2.name}" created with ${tables2.length} tables`);
    await app.close();
    console.log('Seed completed!');
}
seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map