import { IsOptional, IsString } from "class-validator";

export class updateUser{
    @IsOptional()
    @IsString()
    fullName:string;

    @IsOptional()
    @IsString()
    email:string;
}