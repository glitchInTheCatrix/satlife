import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { PricesModule } from "./prices/prices.module";
import { PaymentsModule } from "./payments/payments.module";
import { EmailModule } from "./email/email.module";
import { ExcelModule } from "./excel/excel.module";
import { MetalRatesModule } from "./metal-rates/metal-rates.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    PricesModule,
    PaymentsModule,
    EmailModule,
    ExcelModule,
    MetalRatesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
