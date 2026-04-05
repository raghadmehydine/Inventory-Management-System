
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { createCategoryDto } from './dto/createCategory.dto';
import { updateCategoryDto } from './dto/updateCategory.dto';


@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category)
        private categoryRepo :Repository<Category>
    ){}

    async findAll(){
        return this.categoryRepo.find();
    }

    async findOne(id:number){
        const category = await this.categoryRepo.findOneBy({id});
        if(!category){
            throw new NotFoundException('Category not found');
        }
        return category;
    }

    async create(categoryData:createCategoryDto){
        const category = await this.categoryRepo.create(categoryData);
        await this.categoryRepo.save(category);
        return category;
    }

    async update(id:number, updateCategory:updateCategoryDto){
        const category = await this.findCategoryById(id);
        category.name = updateCategory.name ?? category.name;
        category.description = updateCategory.description ?? category.description;
        await this.categoryRepo.save(category);
        return category;
    }

    async delete(id:number){
        await this.findCategoryById(id);
        await this.categoryRepo.softDelete(id);
    }
    private async findCategoryById(id:number){
        const category = await this.categoryRepo.findOneBy({id});
        if(!category){
            throw new NotFoundException('Category Not Found');
        }
        return category;
    }
}
