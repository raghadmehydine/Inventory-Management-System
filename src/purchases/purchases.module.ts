import { Module } from '@nestjs/common';
import { PurchasesController } from './purchases.controller';
import { PurchasesService } from './purchases.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Purchase } from './entities/purchases.entity';
import { Product } from 'src/products/entities/product.entity';
import { Supplier } from 'src/suppliers/entities/supplier.entity';
import { PurchaseItem } from 'src/purchasesitem/entities/purchasesItems.entity';

@Module({
    controllers:[PurchasesController],
    providers:[PurchasesService],
    imports:[TypeOrmModule.forFeature([Purchase,Product,Supplier, PurchaseItem])]
})
export class PurchasesModule {}
