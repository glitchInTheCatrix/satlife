import { PricesService } from "./prices.service";
import { CreatePriceDto } from "./dto/create-price.dto";
import { UpdatePriceDto } from "./dto/update-price.dto";
import { Price } from "./entities/price.entity";
import { MetalType } from "@prisma/client";
export declare class PricesController {
    private readonly pricesService;
    constructor(pricesService: PricesService);
    create(createPriceDto: CreatePriceDto): Promise<Price>;
    findAll(metal?: MetalType, skip?: number, take?: number): Promise<Price[]>;
    findLatest(metal?: MetalType): Promise<Price | null>;
    findOne(id: string): Promise<Price>;
    update(id: string, updatePriceDto: UpdatePriceDto): Promise<Price>;
    remove(id: string): Promise<void>;
}
