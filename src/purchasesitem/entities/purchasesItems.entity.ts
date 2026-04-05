import { Product } from "src/products/entities/product.entity";
import { Purchase } from "src/purchases/entities/purchases.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity('purchasesitems')
export class PurchaseItem{
    @PrimaryGeneratedColumn()
    id:number;

    @ManyToOne(()=>Purchase,(purchase)=>purchase.purchasesitem,{onDelete:'CASCADE'})
    purchase:Purchase

    @ManyToOne(()=>Product,(product)=>product.purchases,{onDelete:'CASCADE'})
    product:Product

    @Column({nullable:false})
    quantity:number;

    @Column()
    unitPrice:number

    @Column()
    totalPrice:number;

}