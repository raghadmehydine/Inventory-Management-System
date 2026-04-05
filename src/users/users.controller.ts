import { Body, Controller, Delete, ForbiddenException, Get, Param, ParseIntPipe, Patch, Post, Query, Request, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Roles } from 'src/shared/decorators/role.decorator';
import { Role } from 'types/role.enum';
import { CreateUser } from './dto/createUser.dto';
import { updateUser } from './dto/updateUser.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { User } from './entities/user.entity';

@ApiBearerAuth()
@UseGuards( AuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
    constructor(private userService:UsersService){}
    @Get()
    @Roles(Role.ADMIN)
    findAll(@Query() query:any){
        return this.userService.findAll(query);
    }

    @Get(':id')
    @Roles(Role.ADMIN)
    findOne(@Param('id',ParseIntPipe) id:number){
        return this.userService.findOne(id);
    }

    @Post()
    @ApiOkResponse({
        description:'user created successfully',
        type:User,
    })
    @Roles(Role.ADMIN)
    create(@Body() body:CreateUser){
        return this.userService.create(body);
    }

    @ApiOkResponse({
        description:'only the logged user can update his account'
    })
    @Patch(':id')
    @Roles(Role.ADMIN,Role.MANAGER,Role.USER,Role.STAFF)
    update(@Param('id',ParseIntPipe) id:number, @Body() body:updateUser, @Request() req){
        if(id != Number(req.user.id)){
            throw new ForbiddenException('you can only update your account');
        }
        return this.userService.update(id, body);
    }
    
    @Delete(':id')
    @Roles(Role.ADMIN)
    delete(@Param('id',ParseIntPipe) id:number){
        return this.userService.delete(id);
    }
}
