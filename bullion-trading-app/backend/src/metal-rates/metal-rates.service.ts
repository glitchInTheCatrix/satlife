import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

type MetalType = 'XAU' | 'XAG';

export interface MetalRateResponse {
  price: number;
  change24h: number;
  lastUpdated: string;
}

@Injectable()
export class MetalRatesService {
  private readonly apiKey: string;
  private readonly baseUrl = 'https://www.goldapi.io/api';

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('RATE_API_KEY');
    if (!this.apiKey) {
      throw new Error('RATE_API_KEY is not configured');
    }
  }

  private async fetchMetalRate(metal: MetalType, currency: string = 'INR'): Promise<MetalRateResponse> {
    if (!['XAU', 'XAG'].includes(metal)) {
      throw new BadRequestException('Invalid metal type. Must be XAU (gold) or XAG (silver)');
    }

    try {
      const response = await axios.get(`${this.baseUrl}/${metal}/${currency}`, {
        headers: {
          'x-access-token': this.apiKey,
        },
      });

      return {
        price: response.data.price,
        change24h: response.data.change_24h,
        lastUpdated: new Date().toISOString(),
      };
    } catch (error) {
      console.error(`Error fetching ${metal} rate:`, error);
      throw new Error(`Failed to fetch ${metal} rate: ${error.message}`);
    }
  }

  async getGoldRate(currency: string = 'INR'): Promise<MetalRateResponse> {
    return this.fetchMetalRate('XAU', currency);
  }

  async getSilverRate(currency: string = 'INR'): Promise<MetalRateResponse> {
    return this.fetchMetalRate('XAG', currency);
  }

  async getRates(currency: string = 'INR'): Promise<{
    gold: MetalRateResponse;
    silver: MetalRateResponse;
  }> {
    const [gold, silver] = await Promise.all([
      this.getGoldRate(currency),
      this.getSilverRate(currency),
    ]);

    return { gold, silver };
  }
}
