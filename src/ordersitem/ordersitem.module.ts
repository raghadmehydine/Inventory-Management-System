import { forwardRef, Module } from '@nestjs/common';
import { OrdersitemService } from './ordersitem.service';
import { OrdersitemController } from './ordersitem.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from './entities/ordersItem.entity';
import { Product } from 'src/products/entities/product.entity';
import { Order } from 'src/orders/entities/order.entity';
import { OrdersModule } from 'src/orders/orders.module';

@Module({
  providers: [OrdersitemService],
  controllers: [OrdersitemController],
  imports:[TypeOrmModule.forFeature([OrderItem,Product,Order])],
  exports:[OrdersitemService]
})
export class OrdersitemModule {}
