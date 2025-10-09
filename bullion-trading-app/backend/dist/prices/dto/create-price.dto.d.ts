import { MetalType } from "@prisma/client";
export declare class CreatePriceDto {
    metal: MetalType;
    price: number;
    currency: string;
}
