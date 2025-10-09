import { Module } from "@nestjs/common";
import { PricesService } from "./prices.service";
import { PricesController } from "./prices.controller";
import { PrismaModule } from "../prisma/prisma.module";
import { PrismaService } from "../prisma/prisma.service";

@Module({
  imports: [PrismaModule],
  controllers: [PricesController],
  providers: [PricesService, PrismaService],
  exports: [PricesService],
})
export class PricesModule {}
