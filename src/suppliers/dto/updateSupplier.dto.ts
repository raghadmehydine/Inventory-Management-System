import { IsEmail, IsNumber, IsOptional, IsString, Length, Matches, Max, Min } from "class-validator";

export class updateSupplier{
    @IsOptional()
    @IsString()
    fullName:string;

    @IsOptional()
    @IsString()
    @IsEmail()
    email:string;

    @IsString()
    @IsOptional()
    @Length(8,8)
    @Matches(/^\d+$/)
    phone:string;
}