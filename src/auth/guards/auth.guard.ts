import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate{
    constructor(private jwtService:JwtService){}
    canActivate(context: ExecutionContext): boolean {
        const request: Request=context.switchToHttp().getRequest();
        const authorization =  request.headers.authorization;
        if(!authorization){
            throw new UnauthorizedException('from auth');
        }
        const [type,token]=authorization.split(' ');
        if(type=='Bearer' && token){
            const valid = this.jwtService.verify(token);
            if(!valid){throw new UnauthorizedException();}
        }
        const user = this.jwtService.decode(token);
        console.log(user);
        request['user']=user;
        return true;
    }
}
