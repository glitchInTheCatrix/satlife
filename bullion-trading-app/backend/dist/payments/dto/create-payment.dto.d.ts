import { CurrencyType } from "@prisma/client";
export type PaymentType = "DEPOSIT" | "WITHDRAWAL";
export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";
export declare class CreatePaymentDto {
    amount: number;
    currency?: CurrencyType;
    type: PaymentType;
    referenceId?: string;
    metadata?: Record<string, any>;
}
