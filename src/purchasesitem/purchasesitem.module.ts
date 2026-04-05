import { Module } from '@nestjs/common';
import { PurchasesitemService } from './purchasesitem.service';
import { PurchasesitemController } from './purchasesitem.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PurchaseItem } from './entities/purchasesItems.entity';

@Module({
  providers: [PurchasesitemService],
  controllers: [PurchasesitemController],
  imports:[TypeOrmModule.forFeature([PurchaseItem])]
})
export class PurchasesitemModule {}
