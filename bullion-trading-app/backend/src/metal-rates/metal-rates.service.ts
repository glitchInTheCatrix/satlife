import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { MetalType } from '@bullion/shared';

export interface MetalRateResponse {
  price: number;
  change24h: number;
  lastUpdated: string;
}

@Injectable()
export class MetalRatesService {
  private readonly logger = new Logger(MetalRatesService.name);
  private readonly apiKey: string;
  private readonly baseUrl = 'https://www.goldapi.io/api';

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('RATE_API_KEY');
  }

  private mapMetalToSymbol(metal: string): string {
    switch (metal.toUpperCase()) {
      case MetalType.GOLD:
        return 'XAU';
      case MetalType.SILVER:
        return 'XAG';
      case MetalType.PLATINUM:
        return 'XPT';
      case MetalType.PALLADIUM:
        return 'XPD';
      default:
        throw new BadRequestException(`Unsupported metal type: ${metal}`);
    }
  }

  private async fetchMetalRate(metalSymbol: string, currency: string = 'USD'): Promise<MetalRateResponse> {
    if (!this.apiKey) {
      this.logger.warn('RATE_API_KEY is not configured. Returning mock data.');
      return {
        price: metalSymbol === 'XAU' ? 2000 : 25,
        change24h: 0.5,
        lastUpdated: new Date().toISOString(),
      };
    }

    try {
      const response = await axios.get(`${this.baseUrl}/${metalSymbol}/${currency}`, {
        headers: {
          'x-access-token': this.apiKey,
        },
      });

      return {
        price: response.data.price,
        change24h: response.data.chg_24h || response.data.change_24h || 0,
        lastUpdated: new Date().toISOString(),
      };
    } catch (error: any) {
      this.logger.error(`Error fetching ${metalSymbol} rate: ${error.message}`);
      throw new BadRequestException(`Failed to fetch ${metalSymbol} rate`);
    }
  }

  async getGoldRate(currency: string = 'USD'): Promise<MetalRateResponse> {
    return this.fetchMetalRate('XAU', currency);
  }

  async getSilverRate(currency: string = 'USD'): Promise<MetalRateResponse> {
    return this.fetchMetalRate('XAG', currency);
  }

  async getRates(currency: string = 'USD'): Promise<Record<string, MetalRateResponse>> {
    const metals = [MetalType.GOLD, MetalType.SILVER];
    const results: Record<string, MetalRateResponse> = {};

    await Promise.all(
      metals.map(async (metal) => {
        results[metal.toLowerCase()] = await this.fetchMetalRate(this.mapMetalToSymbol(metal), currency);
      })
    );

    return results;
  }

  async getRateByMetal(metal: string, currency: string = 'USD'): Promise<MetalRateResponse> {
    const symbol = this.mapMetalToSymbol(metal);
    return this.fetchMetalRate(symbol, currency);
  }
}
