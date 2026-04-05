import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUser{
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    fullName:string;

    @IsEmail()
    @ApiProperty()
    email:string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password:string;
}