import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class updateCategoryDto{
    @IsString()
    @IsOptional()
    name:string;

    @IsString()
    @IsOptional()
    description:string;
}