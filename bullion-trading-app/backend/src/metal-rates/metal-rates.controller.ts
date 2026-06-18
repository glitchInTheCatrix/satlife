import { Controller, Get, Query, Param, BadRequestException } from '@nestjs/common';
import { MetalRatesService } from './metal-rates.service';

@Controller('rates')
export class MetalRatesController {
  constructor(private readonly metalRatesService: MetalRatesService) {}

  @Get('gold')
  async getGoldRate(
    @Query('currency') currency: string = 'USD',
  ) {
    return this.metalRatesService.getGoldRate(currency);
  }

  @Get('silver')
  async getSilverRate(
    @Query('currency') currency: string = 'USD',
  ) {
    return this.metalRatesService.getSilverRate(currency);
  }

  @Get()
  async getRates(
    @Query('currency') currency: string = 'USD',
  ) {
    return this.metalRatesService.getRates(currency);
  }

  @Get(':metal')
  async getMetalRate(
    @Param('metal') metal: string,
    @Query('currency') currency: string = 'USD',
  ) {
    return this.metalRatesService.getRateByMetal(metal, currency);
  }
}
