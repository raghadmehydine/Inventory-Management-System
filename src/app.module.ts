import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { OrdersModule } from './orders/orders.module';
import { OrdersitemModule } from './ordersitem/ordersitem.module';
import { PurchasesModule } from './purchases/purchases.module';
import { PurchasesitemModule } from './purchasesitem/purchasesitem.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        entities: [],
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
          secret: config.get<string>('SECRET_JWT_KEY'),
          signOptions: { expiresIn: '1d' },
          }),
        global: true,
    }),

    UsersModule,
    AuthModule,
    SuppliersModule,
    CategoriesModule,
    ProductsModule,
    SuppliersModule,
    OrdersModule,
    OrdersitemModule,
    PurchasesModule,
    PurchasesitemModule,
    ThrottlerModule.forRoot({
      throttlers:[{ttl:60000, limit:3}]
    }),
  ],

  controllers: [AppController],
  providers: [
    AppService,
    {provide:APP_GUARD, useClass:ThrottlerGuard},
  ],
})
export class AppModule {}
