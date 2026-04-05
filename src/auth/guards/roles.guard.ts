import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";

import { Role } from "types/role.enum";
import { Request } from "express";
import { ROLE_KEY } from "src/shared/decorators/role.decorator";
@Injectable()
export class RolesGuard implements CanActivate{
    constructor(private reflector:Reflector){}
    canActivate(context: ExecutionContext){
        console.log('HIT');
        const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLE_KEY,[
            context.getHandler(),
            context.getClass(),
        ]);
        const request: any = context.switchToHttp().getRequest<Request>();
        const user = request.user;
        console.log(user);
        if(!user) throw new ForbiddenException();
        if(!requiredRoles.includes(user.role)) throw new ForbiddenException("You dont have permission to access");
        return true;
    }
}