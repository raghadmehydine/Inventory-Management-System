import { Product } from "src/products/entities/product.entity";
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from "typeorm";
@Entity('categories')
export class Category{
    @PrimaryGeneratedColumn()
    id:number

    @Column({unique:true})
    name:string

    @Column()
    description:string

    @CreateDateColumn()
    createdAt:Date
    
    @UpdateDateColumn()
    updatedAt:Date
    
    @DeleteDateColumn()
    deletedAt:Date
    
    @OneToMany(()=>Product,(product)=>product.category,{cascade:true})
    products:Product[]
    
}