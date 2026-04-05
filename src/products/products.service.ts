import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { LessThanOrEqual, Repository } from 'typeorm';
import { createProductDto } from './dto/createProduct.dto';

import { Supplier } from 'src/suppliers/entities/supplier.entity';
import { ILike } from 'typeorm';
import { updateProductDto } from './dto/updateproduct.dto';
import { Category } from 'src/categories/entities/category.entity';
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private prodrepo: Repository<Product>,

    @InjectRepository(Supplier)
    private supplierRepo: Repository<Supplier>,

    @InjectRepository(Category)
    private categRepo: Repository<Category>,


  ) {}

  async findAll(query: any) {
    const where: any = {};

    if (query.category) {
      where.category = {
        name: ILike(`%${query.category}%`),
      };
    }
    if(query.supplier){
      where.supplier = {
        fullName: ILike(`%${query.supplier}%`),
      };
    }
    if (query.name) {
      where.name = ILike(`%${query.name}%`);
    }

    if (query.quantityInStock) {
      where.quantityInStock = LessThanOrEqual(+query.quantityInStock);
    }

    return this.prodrepo.find({
      where
    });
  }
  
  async noStock(){
    const products = await this.prodrepo.find({
      where:{quantityInStock:0},
    });
    if(products.length ===0){
      return {message:'All products have stock'};
    }
    return products;
  }
  
  async findOne(id: number) {
    const product = await this.prodrepo.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('product not found');
    }
    return product;
  }

  async create(dto: createProductDto) {
  const category = await this.categRepo.findOne({where:{id:dto.categoryId}});
  if(!category){
    throw new NotFoundException(`category with id ${dto.categoryId} does not exist`);
  }
  const supplier = await this.supplierRepo.findOne({where:{id:dto.supplierId}});
  if(!supplier){
    throw new NotFoundException (`Supplier with  id ${dto.supplierId} does not exist`);
  }
  const product = this.prodrepo.create({
    name: dto.name,
    quantityInStock: dto.quantityInStock,
    price: dto.price,
    supplier: supplier, 
    category: category,
  });

  return this.prodrepo.save(product);
}
  async update(id: number, productData: updateProductDto) {
    const product = await this.findProductById(id);
    product.name = productData.name ?? product.name;
    product.quantityInStock =
      productData.quantityInStock ?? product.quantityInStock;
    if (productData.supplierId) {
      const supplier = await this.supplierRepo.findOneBy({
        id: productData.supplierId,
      });
      if (!supplier) {
        throw new NotFoundException('Supplier dont exist');
      }
      product.supplier = supplier;
    }
    return await this.prodrepo.save(product);
  }
  async delete(id: number) {
    await this.findProductById(id);
    await this.prodrepo.softDelete(id);
  }
  private async findProductById(id: number) {
    const product = await this.prodrepo.findOneBy({ id });
    if (!product) {
      throw new NotFoundException('product not found');
    }
    return product;
  }
}
