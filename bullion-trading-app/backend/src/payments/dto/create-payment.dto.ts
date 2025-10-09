import {
  IsNumber,
  IsString,
  IsIn,
  IsOptional,
  IsObject,
} from "class-validator";
import { CurrencyType } from "@prisma/client";

export type PaymentType = "DEPOSIT" | "WITHDRAWAL";
export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";

export class CreatePaymentDto {
  @IsNumber()
  amount: number;

  @IsString()
  @IsIn(Object.values(CurrencyType))
  @IsOptional()
  currency?: CurrencyType = CurrencyType.USD;

  @IsString()
  @IsIn(["DEPOSIT", "WITHDRAWAL"])
  type: PaymentType;

  @IsString()
  @IsOptional()
  referenceId?: string;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}
