import { ConfigService } from '@nestjs/config';
export interface MetalRateResponse {
    price: number;
    change24h: number;
    lastUpdated: string;
}
export declare class MetalRatesService {
    private configService;
    private readonly logger;
    private readonly apiKey;
    private readonly baseUrl;
    constructor(configService: ConfigService);
    private mapMetalToSymbol;
    private fetchMetalRate;
    getGoldRate(currency?: string): Promise<MetalRateResponse>;
    getSilverRate(currency?: string): Promise<MetalRateResponse>;
    getRates(currency?: string): Promise<Record<string, MetalRateResponse>>;
    getRateByMetal(metal: string, currency?: string): Promise<MetalRateResponse>;
}
