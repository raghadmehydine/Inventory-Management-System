import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class createProductDto{
    @IsString()
    @IsNotEmpty()
    name:string;

    @IsInt()
    @IsNotEmpty()
    quantityInStock:number;

    @IsNotEmpty()
    @IsInt()
    price:number;

    @IsNotEmpty()
    @IsInt()
    supplierId:number;

    @IsNotEmpty()
    @IsInt()
    categoryId:number;
}