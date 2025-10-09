import { Payment as PrismaPayment, Prisma, CurrencyType } from "@prisma/client";

export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";
export type PaymentType = "DEPOSIT" | "WITHDRAWAL" | "REFUND" | "FEE";

export class Payment implements PrismaPayment {
  id: number;
  userId: number;
  amount: number;
  currency: CurrencyType;
  status: PaymentStatus;
  type: PaymentType;
  referenceId: string | null;
  metadata: Prisma.JsonValue | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Payment>) {
    Object.assign(this, partial);
  }
}
