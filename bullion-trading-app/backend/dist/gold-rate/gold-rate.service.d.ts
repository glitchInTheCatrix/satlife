import { ConfigService } from '@nestjs/config';
export declare class GoldRateService {
    private configService;
    private readonly apiKey;
    private readonly baseUrl;
    constructor(configService: ConfigService);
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
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        data?: undefined;
    }>;
}
