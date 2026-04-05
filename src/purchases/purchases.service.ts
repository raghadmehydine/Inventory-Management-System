import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PurchaseItem } from 'src/purchasesitem/entities/purchasesItems.entity';
import { Purchase } from './entities/purchases.entity';
import { Repository } from 'typeorm';
import { Product } from 'src/products/entities/product.entity';
import { Supplier } from 'src/suppliers/entities/supplier.entity';
import { createPurchaseDto } from './dto/createPurchase.dto';
import { purchaseItemDto } from 'src/purchasesitem/dto/createItem.dto';

@Injectable()
export class PurchasesService {
    constructor(
        @InjectRepository(Purchase)
        private purchaseRepo:Repository<Purchase>,

        @InjectRepository(Product)
        private prodRepo:Repository<Product>,

        @InjectRepository(Supplier)
        private suppRepo:Repository<Supplier>,

        @InjectRepository(PurchaseItem)
        private itemRepo:Repository<PurchaseItem>
    ){}

    async create(@Body() purchase:createPurchaseDto){
        const supId = await this.suppRepo.findOne({
            where:{id:purchase.supplierId},
        });
        if(!supId){
            throw new NotFoundException(`no supplier found with this id ${purchase.supplierId}, please create the supplier first`);
        }
        for(const prod of purchase.purchases){
            const product = await this.prodRepo.findOne({
                where:{id:prod.productId}
            });
            if(!product){
                throw new NotFoundException(`product with this id ${prod.productId} is not found`);
            }
        }
            const buy = this.purchaseRepo.create({
            supplier:supId,
            totalAmount:0,
        });
        const saved = await this.purchaseRepo.save(buy);

        let total = 0;
        for (const item of purchase.purchases){
            const product = await this.prodRepo.findOne({
                where:{id:item.productId}
            });
            if(!product){
                throw new NotFoundException(`product with id ${item.productId} not found, please create the product`);
            }
            const itemPrice = item.quantity * product.price;
            total +=itemPrice;

            const purchaseItem = await this.itemRepo.create({
                purchase:saved,
                product:product,
                quantity:item.quantity,
                unitPrice:product.price,
                totalPrice: itemPrice,
            });
            await this.itemRepo.save(purchaseItem);
            product.quantityInStock += item.quantity;
            await this.prodRepo.save(product);
        }
        saved.totalAmount = total;
        return await this.purchaseRepo.save(saved);
    }
}
