import { IsEmail, IsNotEmpty, IsString, Length, Matches } from "class-validator";

export class createSupplier{
    @IsNotEmpty()
    @IsString()
    fullName:string;

    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email:string;

    @IsNotEmpty()
    @IsString()
    @Length(8,8)
    @Matches(/^\d+$/)
    phone:string;
}