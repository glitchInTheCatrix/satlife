import { MetalRatesService } from './metal-rates.service';
export declare class MetalRatesController {
    private readonly metalRatesService;
    constructor(metalRatesService: MetalRatesService);
    getGoldRate(currency?: string): Promise<import("./metal-rates.service").MetalRateResponse>;
    getSilverRate(currency?: string): Promise<import("./metal-rates.service").MetalRateResponse>;
    getRates(currency?: string): Promise<Record<string, import("./metal-rates.service").MetalRateResponse>>;
    getMetalRate(metal: string, currency?: string): Promise<import("./metal-rates.service").MetalRateResponse>;
}
