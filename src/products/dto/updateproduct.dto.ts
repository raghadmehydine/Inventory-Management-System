import {IsInt,IsOptional, IsString, Min } from "class-validator";

export class updateProductDto{
    @IsOptional()
    @IsString()
    name:string;

    @IsOptional()
    @IsInt()
    @Min(1)
    quantityInStock:number;

    @IsOptional()
    @IsInt()
    price:number;

    @IsOptional()
    @IsInt()
    supplierId:number;

    
}