import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { Repository } from 'typeorm';
import { OrderItem } from 'src/ordersitem/entities/ordersItem.entity';
import { Product } from 'src/products/entities/product.entity';
import { User } from 'src/users/entities/user.entity';
import { createItemsDto } from 'src/ordersitem/dto/createOrderItem.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private itemRepo: Repository<OrderItem>,
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async createOrder(userId: number, items: createItemsDto[]) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('user not found');
    }
    for (const item of items) {
      const product = await this.productRepo.findOne({
        where: { id: item.productId },
      });
      if (!product) {
        throw new NotFoundException(
          `product with this id ${item.productId} not found`,
        );
      }
      if (product.quantityInStock < item.quantity) {
        throw new BadRequestException(
          `not enough stock to product with this id ${product.id}`,
        );
      }
    }
    const order = this.orderRepo.create({
      orderBy: user,
    });

    const done = await this.orderRepo.save(order);
    const orderItems: OrderItem[] = [];
    for (const item of items) {
      const product = await this.productRepo.findOne({
        where: { id: item.productId },
      });
      if (!product) {
        throw new NotFoundException(
          `product with this id ${item.productId} not found`,
        );
      }
      if (product.quantityInStock < item.quantity) {
        throw new BadRequestException(
          `not enough stock to product with this id ${product.id}`,
        );
      }
      product.quantityInStock -= item.quantity;
      await this.productRepo.save(product);
      const orderItem = await this.itemRepo.create({
        order: done,
        product: product,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice: product.price * item.quantity,
      });
      orderItems.push(orderItem);
    }
    await this.itemRepo.save(orderItems);
    return done;
  }
}
