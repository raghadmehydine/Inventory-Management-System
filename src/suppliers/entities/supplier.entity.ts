import { Product } from "src/products/entities/product.entity";
import { Purchase } from "src/purchases/entities/purchases.entity";
import { Column, PrimaryGeneratedColumn,CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Entity, OneToMany } from "typeorm";
@Entity('suppliers')
export class Supplier{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    fullName:string

    @Column()
    email:string

    @Column()
    phone:string

    @CreateDateColumn()
    createdAt:Date
    
    @UpdateDateColumn()
    updatedAt:Date
    
    @DeleteDateColumn()
    deletedAt:Date

    @OneToMany(()=>Product,(products)=>products.supplier)
    products:Product[]

    @OneToMany(()=>Purchase, (purchases)=>purchases.supplier)
    purchases:Purchase[]
    
}