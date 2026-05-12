import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const getDatabaseConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'recruiting_db',
  entities: [__dirname + '/../modules/**/entities/*.entity{.ts,.js}'],
  synchronize: true, // Auto-create/update schema from entities
  logging: process.env.NODE_ENV === 'development',
});
