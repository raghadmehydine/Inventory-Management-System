import { Order } from "src/orders/entities/order.entity";
import { Product } from "src/products/entities/product.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('orderItems')
export class OrderItem{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>Order, (order) =>order.orderItem,{onDelete:'CASCADE'})
    @JoinColumn({name:'orderId'})
    order:Order

    @ManyToOne(()=>Product, (product)=>product.orderItems,{onDelete:'CASCADE'})
    @JoinColumn({name:'product_id'})
    product:Product

    @Column()
    quantity:number;

    @Column()
    unitPrice:number;

    @Column()
    totalPrice:number;

}