import { PrismaService } from "../prisma/prisma.service";
import { CreatePriceDto } from "./dto/create-price.dto";
import { UpdatePriceDto } from "./dto/update-price.dto";
import { Price, MetalType } from "@prisma/client";
export declare class PricesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createPriceDto: CreatePriceDto): Promise<Price>;
    findAll(params?: {
        skip?: number;
        take?: number;
        metal?: MetalType;
    }): Promise<Price[]>;
    findLatest(metal?: MetalType): Promise<Price | null>;
    findOne(id: number): Promise<Price | null>;
    update(id: number, updatePriceDto: UpdatePriceDto): Promise<Price>;
    remove(id: number): Promise<void>;
}
