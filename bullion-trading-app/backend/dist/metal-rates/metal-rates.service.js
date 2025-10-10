"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetalRatesService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("axios");
let MetalRatesService = class MetalRatesService {
    constructor(configService) {
        this.configService = configService;
        this.baseUrl = 'https://www.goldapi.io/api';
        this.apiKey = this.configService.get('RATE_API_KEY');
        if (!this.apiKey) {
            throw new Error('RATE_API_KEY is not configured');
        }
    }
    async fetchMetalRate(metal, currency = 'INR') {
        if (!['XAU', 'XAG'].includes(metal)) {
            throw new common_1.BadRequestException('Invalid metal type. Must be XAU (gold) or XAG (silver)');
        }
        try {
            const response = await axios_1.default.get(`${this.baseUrl}/${metal}/${currency}`, {
                headers: {
                    'x-access-token': this.apiKey,
                },
            });
            return {
                price: response.data.price,
                change24h: response.data.change_24h,
                lastUpdated: new Date().toISOString(),
            };
        }
        catch (error) {
            console.error(`Error fetching ${metal} rate:`, error);
            throw new Error(`Failed to fetch ${metal} rate: ${error.message}`);
        }
    }
    async getGoldRate(currency = 'INR') {
        return this.fetchMetalRate('XAU', currency);
    }
    async getSilverRate(currency = 'INR') {
        return this.fetchMetalRate('XAG', currency);
    }
    async getRates(currency = 'INR') {
        const [gold, silver] = await Promise.all([
            this.getGoldRate(currency),
            this.getSilverRate(currency),
        ]);
        return { gold, silver };
    }
};
exports.MetalRatesService = MetalRatesService;
exports.MetalRatesService = MetalRatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MetalRatesService);
//# sourceMappingURL=metal-rates.service.js.map