import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePriceDto } from "./dto/create-price.dto";
import { UpdatePriceDto } from "./dto/update-price.dto";
import { Price, MetalType } from "@prisma/client";

@Injectable()
export class PricesService {
  constructor(private prisma: PrismaService) {}

  async create(createPriceDto: CreatePriceDto): Promise<Price> {
    return this.prisma.price.create({
      data: {
        metal: createPriceDto.metal,
        price: createPriceDto.price,
      },
    });
  }

  async findAll(
    params: {
      skip?: number;
      take?: number;
      metal?: MetalType;
    } = {}
  ): Promise<Price[]> {
    const { skip, take, metal } = params;
    const where = metal ? { metal } : undefined;
  
    return this.prisma.price.findMany({
      skip,
      take,
      where,
      orderBy: {
        timestamp: 'desc',
      },
    });
  }

  async findLatest(metal?: MetalType): Promise<Price | null> {
    const where = metal ? { metal } : undefined;
    const prices = await this.prisma.price.findMany({
      where,
      orderBy: {
        timestamp: "desc",
      },
      take: 1,
    });

    return prices[0] || null;
  }

  async findOne(id: number): Promise<Price | null> {
    const price = await this.prisma.price.findUnique({
      where: { id },
    });

    if (!price) {
      throw new NotFoundException(`Price with ID ${id} not found`);
    }

    return price;
  }

  async update(id: number, updatePriceDto: UpdatePriceDto): Promise<Price> {
    try {
      return await this.prisma.price.update({
        where: { id },
        data: {
          metal: updatePriceDto.metal,
          price: updatePriceDto.price,
        },
      });
    } catch (error) {
      if (error.code === "P2025") {
        throw new NotFoundException(`Price with ID ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.price.delete({
        where: { id },
      });
    } catch (error) {
      if (error.code === "P2025") {
        throw new NotFoundException(`Price with ID ${id} not found`);
      }
      throw error;
    }
  }
}
