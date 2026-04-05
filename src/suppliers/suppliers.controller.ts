import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { createSupplier } from './dto/createSupplier.dto';
import { updateSupplier } from './dto/updateSupplier.dto';
import { ILike } from 'typeorm';
import { Roles } from 'src/shared/decorators/role.decorator';
import { Role } from 'types/role.enum';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { Supplier } from './entities/supplier.entity';

@UseGuards(AuthGuard,RolesGuard)
@ApiBearerAuth()
@Controller('suppliers')
export class SuppliersController {
    constructor(private supplierService:SuppliersService){}

    @Get()
    @Roles(Role.ADMIN,Role.MANAGER)
    findAll(@Query() query:any){
        return this.supplierService.findAll(query)
    }

    @Get(":id")
    @Roles(Role.ADMIN,Role.MANAGER)
    findOne(@Param('id',ParseIntPipe) id:number){
        return this.supplierService.findOne(id);
    }

    @Post()
    @ApiOkResponse({
        description:'Supplier Created Successfully',
        type:Supplier,
    })
    @Roles(Role.ADMIN,Role.MANAGER)
    create(@Body() body:createSupplier){
        return this.supplierService.create(body);
    }

    @Patch(':id')
    @Roles(Role.ADMIN,Role.MANAGER)
    update(@Param('id',ParseIntPipe) id:number, @Body() body:updateSupplier){
        return this.supplierService.update(id,body);
    }

    @ApiOkResponse({
        description:'Deleted successfully',
        type:Supplier,
    })
    @Delete(':id')
    @Roles(Role.ADMIN)
    @ApiOkResponse({
        description:'supplier deleted successfully'
    })
    delete(@Param('id',ParseIntPipe) id:number ){
        this.supplierService.delete(id);
    }
}
