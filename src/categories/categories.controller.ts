import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Roles } from 'src/shared/decorators/role.decorator';
import { Role } from 'types/role.enum';
import { createCategoryDto } from './dto/createCategory.dto';
import { updateCategoryDto } from './dto/updateCategory.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private categoryService: CategoriesService) {}

  @Get()
  @Roles(Role.ADMIN, Role.MANAGER, Role.USER)
  findAll() {
    return this.categoryService.findAll();
  }

  @Get(':id')
  @Roles(Role.ADMIN,Role.MANAGER)
  findOne(@Param('id',ParseIntPipe) id:number){
    return this.categoryService.findOne(id);
  }

  @Post()
  @Roles(Role.ADMIN,Role.MANAGER)
  create(@Body() body:createCategoryDto){
    return this.categoryService.create(body);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.MANAGER)
  update(@Param('id',ParseIntPipe) id:number, @Body() body:updateCategoryDto){
    return this.categoryService.update(id,body);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOkResponse({
    description:'category deleted successfully',
  })
  delete(@Param('id',ParseIntPipe) id:number){return this.categoryService.delete(id);}
}