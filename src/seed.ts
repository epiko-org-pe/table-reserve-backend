import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { RestaurantsService } from './restaurants/restaurants.service';
import { TablesService } from './tables/tables.service';
import { UserRole } from './users/user.entity';
import { CreateRestaurantDto } from './restaurants/dto/create-restaurant.dto';
import { CreateTableDto } from './tables/dto/create-table.dto';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const usersService = app.get(UsersService);
  const restaurantsService = app.get(RestaurantsService);
  const tablesService = app.get(TablesService);

  const admin = await usersService.create({
    name: 'Admin',
    email: 'admin@email.com',
    password: 'admin123',
    role: UserRole.ADMIN,
  });
  console.log('Admin user created:', admin.email);

  const customer = await usersService.create({
    name: 'Juan Perez',
    email: 'juan@email.com',
    password: '123456',
  });
  console.log('Customer user created:', customer.email);

  const restaurantDto: CreateRestaurantDto = {
    name: 'La Trattoria',
    description: 'Auténtica cocina italiana con ingredientes frescos.',
    address: 'Av. Principal 123, Centro',
    capacity: 50,
  };
  const restaurant = await restaurantsService.create(restaurantDto);

  const tablesData: CreateTableDto[] = [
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
  const tables2: CreateTableDto[] = [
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
