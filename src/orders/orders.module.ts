import { forwardRef, Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/products/entities/product.entity';
import { OrderItem } from 'src/ordersitem/entities/ordersItem.entity';
import { User } from 'src/users/entities/user.entity';
import { Order } from './entities/order.entity';
import { OrdersitemModule } from 'src/ordersitem/ordersitem.module';

@Module({
    controllers:[OrdersController],
    providers:[OrdersService],
    imports:[TypeOrmModule.forFeature([Order,Product,OrderItem,User])],
    exports:[OrdersService]
})
export class OrdersModule {}
