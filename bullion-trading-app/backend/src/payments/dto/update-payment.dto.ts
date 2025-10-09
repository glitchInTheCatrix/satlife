import { PartialType } from "@nestjs/mapped-types";
import { CreatePaymentDto, PaymentStatus } from "./create-payment.dto";
import { IsOptional, IsIn, IsObject } from "class-validator";

export class UpdatePaymentDto extends PartialType(CreatePaymentDto) {
  @IsOptional()
  @IsIn(["PENDING", "COMPLETED", "FAILED", "REFUNDED"])
  status?: PaymentStatus;

  @IsObject()
  @IsOptional()
  metadata?: Record<string, any>;
}
