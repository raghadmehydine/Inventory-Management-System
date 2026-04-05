import { PurchaseItem } from "src/purchasesitem/entities/purchasesItems.entity";
import { Supplier } from "src/suppliers/entities/supplier.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('purchases')
export class Purchase{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>Supplier,(supplier)=>supplier.purchases,{onDelete:'CASCADE'})
    @JoinColumn({name:'supplierId'})
    supplier:Supplier

    @Column()
    totalAmount:number;

    @OneToMany(()=>PurchaseItem,(purchaseitem)=>purchaseitem.purchase)
    purchasesitem:PurchaseItem[]
}