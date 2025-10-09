import { IsString, IsNumber, IsOptional, IsIn } from "class-validator";
import { MetalType } from "@prisma/client";

export class CreatePriceDto {
  @IsString()
  @IsIn(["GOLD", "SILVER", "PLATINUM", "PALLADIUM"])
  metal: MetalType;

  @IsNumber()
  price: number;

  @IsString()
  @IsOptional()
  @IsIn(["USD", "INR", "EUR", "GBP"])
  currency: string = "USD";
}
