import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Roles } from 'src/shared/decorators/role.decorator';
import { Role } from 'types/role.enum';
import { createProductDto } from './dto/createProduct.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { updateProductDto } from './dto/updateproduct.dto';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { Product } from './entities/product.entity';



@Controller('products')
export class ProductsController {
    constructor(private productServive:ProductsService){}
    @Get()
    findAll(@Query() query:any){
        return this.productServive.findAll(query);
    }

    @ApiBearerAuth()
    @Get('nostock')
    @UseGuards(AuthGuard,RolesGuard)
    @Roles(Role.ADMIN, Role.MANAGER)
    async noStock(){
        return await this.productServive.noStock();
    }

    @Get(':id')
    findOne(@Param('id',ParseIntPipe) id:number){
        return this.productServive.findOne(id);
    }

    @ApiBearerAuth()
    @Post()
    @ApiOkResponse({
        description:'Product created successfully',
        type:Product,
    })
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN, Role.MANAGER)
    create(@Body() body:createProductDto){
        return this.productServive.create(body);
    }

    @ApiBearerAuth()
    @Patch(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN, Role.MANAGER)
    update(@Param('id',ParseIntPipe) id:number, @Body() body:updateProductDto){
        return this.productServive.update(id,body);
    }

    @ApiBearerAuth()
    @ApiOkResponse({
        description:'product deleted successfully',
    })
    @Delete(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    delete(@Param('id',ParseIntPipe) id:number){
        return this.productServive.delete(id);
    }
}

