import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Supplier } from './entities/supplier.entity';
import { ILike, Repository } from 'typeorm';
import { createSupplier } from './dto/createSupplier.dto';
import { updateSupplier } from './dto/updateSupplier.dto';

@Injectable()
export class SuppliersService {
    constructor(
        @InjectRepository(Supplier)
        private supplierRepo:Repository<Supplier>
    ) {}

    async findAll(query:any){
        return this.supplierRepo.find({where:{fullName:ILike(`%${query.name}%`)}});
    }

    async findOne(id:number){
        const supplier = await this.supplierRepo.findOneBy({id});
        if(!supplier){
            throw new NotFoundException('supplier doesnt found');
        }
        return supplier;
    }

    async create(supplierData:createSupplier){
        const supplier = await this.supplierRepo.create(supplierData);
        return await this.supplierRepo.save(supplier);
    }

    async update(id:number, supplierData:updateSupplier){
        const supplier = await this.findSupplierById(id);
        supplier.fullName = supplierData.fullName ?? supplier.fullName;
        supplier.email = supplierData.email ?? supplier.email;
        supplier.phone = supplierData.phone ??supplier.phone;
        await this.supplierRepo.save(supplier);
        return supplier;
    }

    async delete(id:number){
        await this.findSupplierById(id);
        await this.supplierRepo.softDelete(id);
    }

    private async findSupplierById(id:number){
        const supplier =  await this.supplierRepo.findOneBy({id});
        if(!supplier){
            throw new NotFoundException('supplier not found');
        }
        return supplier;
    }   
}
