import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { ILike, Repository } from 'typeorm';
import { CreateUser } from './dto/createUser.dto';
import * as bcrypt from "bcryptjs";
import { updateUser } from './dto/updateUser.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>
    ){}
    async findOneByEmail(email:string){
        return await this.usersRepo.findOneBy({email});
    }

    async findAll(query: any){
        if(query.fullName){
            return await this.usersRepo.find({where:{fullName: ILike(`%${query.fullName}%`)}});
        }
        return await this.usersRepo.find();
    }

    async findOne(id:number){
        const user = await this.usersRepo.findOneBy({id});
        if(!user){
            throw new NotFoundException('user not found');
        }
        return user;
    }
    
    async create(userData:CreateUser){
        const email = await this.usersRepo.findOneBy({email:userData.email});
         if(email){
            throw new ConflictException('Invalid email');
         }
         const password = await bcrypt.hash(userData.password,12);
         userData.password = password;
         const user = this.usersRepo.save(userData);
         return user;
    }

    async update(id:number,userData:updateUser){
        const user = await this.findUserById(id);
        user.fullName = userData.fullName ?? user.fullName;
        user.email = userData.email ?? user.email;
        await this.usersRepo.save(user);
        return user;
    }

    async delete(id:number){
        await this.findUserById(id);
        await this.usersRepo.softDelete(id);
    }

    private async findUserById(id:number){
        const user = await this.usersRepo.findOneBy({id});
        if(!user){
            throw new NotFoundException('User not found');
        }
        return user;
    }
}
