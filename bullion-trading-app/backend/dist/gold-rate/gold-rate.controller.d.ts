import { GoldRateService } from './gold-rate.service';
export declare class GoldRateController {
    private readonly goldRateService;
    constructor(goldRateService: GoldRateService);
    getGoldRate(currency?: string, date?: string): Promise<{
        success: boolean;
        data: {
            metal: any;
            currency: any;
            rate: any;
            unit: string;
            timestamp: any;
            date: any;
        };
    }>;
}
