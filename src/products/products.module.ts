import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { UsersModule } from 'src/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Supplier } from 'src/suppliers/entities/supplier.entity';
import { Category } from 'src/categories/entities/category.entity';
import { OrderItem } from 'src/ordersitem/entities/ordersItem.entity';

@Module({
    controllers:[ProductsController],
    providers:[ProductsService],
    imports:[TypeOrmModule.forFeature([Product,Supplier,Category,OrderItem])]
})
export class ProductsModule {}
