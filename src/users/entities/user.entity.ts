import { Order } from "src/orders/entities/order.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Role } from "types/role.enum";

@Entity('users')
export class User{
    @PrimaryGeneratedColumn()
    id:number

    @Column({nullable:false})
    fullName:string

    @Column({nullable:false})
    email:string

    @Column({nullable:false})
    password:string

    @Column({type:'enum', enum:Role, default:Role.USER})
    role:Role

    @OneToMany(()=>Order, (order)=>order.orderBy)
    orders:Order[];

    @CreateDateColumn()
    createAt:Date

    @UpdateDateColumn()
    updatedAt:Date

    @DeleteDateColumn()
    deletedAt:Date
}