import { Body, Controller, Get, HttpCode, HttpStatus, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { throttle } from 'rxjs';
import { Throttle } from '@nestjs/throttler';
import { ApiOkResponse } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}
    
    @Post('register')
    create(@Body() body:RegisterDto){
        return this.authService.create(body); 
    }

    @Post('login')
    @ApiOkResponse({
        description:'Logged In',
    })
    @HttpCode(HttpStatus.OK)
    login(@Body() body:LoginDto){
        return this.authService.login(body);
    }

    @UseGuards(AuthGuard)
    @Get('me')
    me(@Request() request:any){
        return this.authService.me(request.user.id);
    }

}
