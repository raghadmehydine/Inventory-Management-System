import { OrderItem } from "src/ordersitem/entities/ordersItem.entity";
import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('orders')
export class Order{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>User, (user)=>user.orders, {onDelete:'CASCADE'})
    @JoinColumn({name:'ordered_by'})
    orderBy:User

    @OneToMany(()=>OrderItem, (item)=>item.order)
    orderItem:OrderItem[]

    @CreateDateColumn()
    createdAt:Date

    @DeleteDateColumn()
    deletedAt:Date
}