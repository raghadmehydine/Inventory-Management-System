import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PurchasesService } from './purchases.service';
import { createPurchaseDto } from './dto/createPurchase.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/shared/decorators/role.decorator';
import { Role } from 'types/role.enum';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('purchases')
export class PurchasesController {
    constructor(private purchaseService:PurchasesService){}

    @UseGuards(AuthGuard,RolesGuard)
    @Roles(Role.ADMIN,Role.MANAGER)
    @ApiBearerAuth()
    @Post()
    create(@Body() body:createPurchaseDto){
        return this.purchaseService.create(body);
    }
}
