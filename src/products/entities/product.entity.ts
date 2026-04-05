import { Category } from "src/categories/entities/category.entity";
import { OrderItem } from "src/ordersitem/entities/ordersItem.entity";
import { PurchaseItem } from "src/purchasesitem/entities/purchasesItems.entity";
import { Supplier } from "src/suppliers/entities/supplier.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, JoinTable, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
@Entity('products')
export class Product{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    name:string

    @Column()
    quantityInStock:number

    @Column()
    price:number

    @CreateDateColumn()
    createdAt:Date

    @UpdateDateColumn()
    updatedAt:Date

    @DeleteDateColumn()
    deletedAt:Date

    @ManyToOne(()=>Category,(category)=>category.products,{nullable:false})
    @JoinColumn({ name: 'categoryId' })
    category:Category

    @ManyToOne(()=>Supplier,(supplier)=>supplier.products,{nullable:false})
    @JoinColumn({ name: 'supplierId' })
    supplier:Supplier

    @OneToMany(()=>OrderItem, (item)=>item.product)
    orderItems:OrderItem[]

    @OneToMany(()=>PurchaseItem,(purchaseitem)=>purchaseitem.product)
    purchases:PurchaseItem[]
}