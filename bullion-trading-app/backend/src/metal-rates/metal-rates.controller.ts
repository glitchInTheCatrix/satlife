import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { MetalRatesService } from './metal-rates.service';

type MetalType = 'gold' | 'silver';

@Controller('rates')
export class MetalRatesController {
  constructor(private readonly metalRatesService: MetalRatesService) {}

  @Get('gold')
  async getGoldRate(
    @Query('currency') currency: string = 'INR',
  ) {
    try {
      return await this.metalRatesService.getGoldRate(currency);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get('silver')
  async getSilverRate(
    @Query('currency') currency: string = 'INR',
  ) {
    try {
      return await this.metalRatesService.getSilverRate(currency);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get()
  async getRates(
    @Query('currency') currency: string = 'INR',
  ) {
    try {
      return await this.metalRatesService.getRates(currency);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Get(':metal')
  async getMetalRate(
    @Query('currency') currency: string = 'INR',
    @Query('metal') metal: MetalType,
  ) {
    try {
      switch (metal) {
        case 'gold':
          return await this.metalRatesService.getGoldRate(currency);
        case 'silver':
          return await this.metalRatesService.getSilverRate(currency);
        default:
          throw new Error('Invalid metal type. Must be "gold" or "silver"');
      }
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
