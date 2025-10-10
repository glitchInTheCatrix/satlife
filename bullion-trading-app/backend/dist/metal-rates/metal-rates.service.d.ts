import { ConfigService } from '@nestjs/config';
export interface MetalRateResponse {
    price: number;
    change24h: number;
    lastUpdated: string;
}
export declare class MetalRatesService {
    private configService;
    private readonly apiKey;
    private readonly baseUrl;
    constructor(configService: ConfigService);
    private fetchMetalRate;
    getGoldRate(currency?: string): Promise<MetalRateResponse>;
    getSilverRate(currency?: string): Promise<MetalRateResponse>;
    getRates(currency?: string): Promise<{
        gold: MetalRateResponse;
        silver: MetalRateResponse;
    }>;
}
