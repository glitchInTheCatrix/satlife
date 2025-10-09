import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from "@nestjs/swagger";
import { PricesService } from "./prices.service";
import { CreatePriceDto } from "./dto/create-price.dto";
import { UpdatePriceDto } from "./dto/update-price.dto";
import { Price } from "./entities/price.entity";
import { MetalType } from "@prisma/client";

@ApiTags("prices")
@Controller("prices")
export class PricesController {
  constructor(private readonly pricesService: PricesService) {}

  @Post()
  @ApiOperation({ summary: "Create a new price entry" })
  @ApiResponse({
    status: 201,
    description: "The price has been successfully created.",
  })
  @ApiResponse({ status: 400, description: "Bad request." })
  create(@Body() createPriceDto: CreatePriceDto): Promise<Price> {
    return this.pricesService.create(createPriceDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all prices with optional filtering" })
  @ApiQuery({
    name: "metal",
    enum: ["GOLD", "SILVER", "PLATINUM", "PALLADIUM"],
    required: false,
  })
  @ApiQuery({ name: "skip", type: Number, required: false })
  @ApiQuery({ name: "take", type: Number, required: false })
  @ApiResponse({ status: 200, description: "Return all prices." })
  findAll(
    @Query("metal") metal?: MetalType,
    @Query("skip") skip?: number,
    @Query("take") take?: number
  ): Promise<Price[]> {
    return this.pricesService.findAll({
      metal,
      skip: skip ? +skip : undefined,
      take: take ? +take : undefined,
    });
  }

  @Get("latest")
  @ApiOperation({ summary: "Get the latest price" })
  @ApiQuery({
    name: "metal",
    enum: ["GOLD", "SILVER", "PLATINUM", "PALLADIUM"],
    required: false,
  })
  @ApiResponse({ status: 200, description: "Return the latest price." })
  findLatest(@Query("metal") metal?: MetalType): Promise<Price | null> {
    return this.pricesService.findLatest(metal);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a price by ID" })
  @ApiResponse({
    status: 200,
    description: "Return the price with the specified ID.",
  })
  @ApiResponse({ status: 404, description: "Price not found." })
  findOne(@Param("id") id: string): Promise<Price> {
    return this.pricesService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a price" })
  @ApiResponse({
    status: 200,
    description: "The price has been successfully updated.",
  })
  @ApiResponse({ status: 404, description: "Price not found." })
  update(
    @Param("id") id: string,
    @Body() updatePriceDto: UpdatePriceDto
  ): Promise<Price> {
    return this.pricesService.update(+id, updatePriceDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a price" })
  @ApiResponse({
    status: 200,
    description: "The price has been successfully deleted.",
  })
  @ApiResponse({ status: 404, description: "Price not found." })
  remove(@Param("id") id: string): Promise<void> {
    return this.pricesService.remove(+id);
  }
}
