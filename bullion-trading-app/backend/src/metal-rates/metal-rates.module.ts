import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MetalRatesController } from './metal-rates.controller';
import { MetalRatesService } from './metal-rates.service';

@Module({
  imports: [
    ConfigModule,
  ],
  controllers: [MetalRatesController],
  providers: [MetalRatesService],
  exports: [MetalRatesService],
})
export class MetalRatesModule {}
