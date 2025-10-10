import { MetalRatesService } from './metal-rates.service';
type MetalType = 'gold' | 'silver';
export declare class MetalRatesController {
    private readonly metalRatesService;
    constructor(metalRatesService: MetalRatesService);
    getGoldRate(currency?: string): Promise<import("./metal-rates.service").MetalRateResponse>;
    getSilverRate(currency?: string): Promise<import("./metal-rates.service").MetalRateResponse>;
    getRates(currency?: string): Promise<{
        gold: import("./metal-rates.service").MetalRateResponse;
        silver: import("./metal-rates.service").MetalRateResponse;
    }>;
    getMetalRate(currency: string, metal: MetalType): Promise<import("./metal-rates.service").MetalRateResponse>;
}
export {};
