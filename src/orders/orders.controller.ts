import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { createOrderDto } from './dto/createOrder.dto';

@UseGuards(AuthGuard)
@Controller('orders')
export class OrdersController {
    constructor(private orderService:OrdersService){}
    @Post()
    async create(@Request() req, @Body() body:createOrderDto){
        const userId = req.user.id;
        return await this.orderService.createOrder(userId,body.items);
    }
}
