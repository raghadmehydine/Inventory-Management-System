import { IsInt, IsNotEmpty } from "class-validator";

export class purchaseItemDto{

    @IsNotEmpty()
    @IsInt()
    productId:number;

    @IsNotEmpty()
    @IsInt()
    quantity:number;

}