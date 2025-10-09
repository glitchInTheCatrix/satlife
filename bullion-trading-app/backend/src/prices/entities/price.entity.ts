import { CurrencyType, MetalType } from "@prisma/client";

export class Price {
  id?: number;
  metal: MetalType;
  price: number;
  currency: CurrencyType;
  timestamp?: string | Date;
}
