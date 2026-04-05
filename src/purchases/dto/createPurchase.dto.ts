import { Type } from "class-transformer";
import { IsArray, IsInt, IsNotEmpty, ValidateNested } from "class-validator";
import { purchaseItemDto } from "src/purchasesitem/dto/createItem.dto";

export class createPurchaseDto{
    @IsInt()
    @IsNotEmpty()
    supplierId:number;

    @IsArray()
    @ValidateNested({each:true})
    @Type(()=>purchaseItemDto)
    purchases:purchaseItemDto[]

}