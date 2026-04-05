import { Type } from "class-transformer";
import { IsArray, ValidateNested } from "class-validator";
import { createItemsDto } from "src/ordersitem/dto/createOrderItem.dto";

export class createOrderDto{
    @IsArray()
    @ValidateNested({each:true})
    @Type(()=>createItemsDto)
    items:createItemsDto[]
}