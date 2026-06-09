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
var MetalRatesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetalRatesService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("axios");
const shared_1 = require("@bullion/shared");
let MetalRatesService = MetalRatesService_1 = class MetalRatesService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(MetalRatesService_1.name);
        this.baseUrl = 'https://www.goldapi.io/api';
        this.apiKey = this.configService.get('RATE_API_KEY');
    }
    mapMetalToSymbol(metal) {
        switch (metal.toUpperCase()) {
            case shared_1.MetalType.GOLD:
                return 'XAU';
            case shared_1.MetalType.SILVER:
                return 'XAG';
            case shared_1.MetalType.PLATINUM:
                return 'XPT';
            case shared_1.MetalType.PALLADIUM:
                return 'XPD';
            default:
                throw new common_1.BadRequestException(`Unsupported metal type: ${metal}`);
        }
    }
    async fetchMetalRate(metalSymbol, currency = 'USD') {
        if (!this.apiKey) {
            this.logger.warn('RATE_API_KEY is not configured. Returning mock data.');
            return {
                price: metalSymbol === 'XAU' ? 2000 : 25,
                change24h: 0.5,
                lastUpdated: new Date().toISOString(),
            };
        }
        try {
            const response = await axios_1.default.get(`${this.baseUrl}/${metalSymbol}/${currency}`, {
                headers: {
                    'x-access-token': this.apiKey,
                },
            });
            return {
                price: response.data.price,
                change24h: response.data.chg_24h || response.data.change_24h || 0,
                lastUpdated: new Date().toISOString(),
            };
        }
        catch (error) {
            this.logger.error(`Error fetching ${metalSymbol} rate: ${error.message}`);
            throw new common_1.BadRequestException(`Failed to fetch ${metalSymbol} rate`);
        }
    }
    async getGoldRate(currency = 'USD') {
        return this.fetchMetalRate('XAU', currency);
    }
    async getSilverRate(currency = 'USD') {
        return this.fetchMetalRate('XAG', currency);
    }
    async getRates(currency = 'USD') {
        const metals = [shared_1.MetalType.GOLD, shared_1.MetalType.SILVER];
        const results = {};
        await Promise.all(metals.map(async (metal) => {
            results[metal.toLowerCase()] = await this.fetchMetalRate(this.mapMetalToSymbol(metal), currency);
        }));
        return results;
    }
    async getRateByMetal(metal, currency = 'USD') {
        const symbol = this.mapMetalToSymbol(metal);
        return this.fetchMetalRate(symbol, currency);
    }
};
exports.MetalRatesService = MetalRatesService;
exports.MetalRatesService = MetalRatesService = MetalRatesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MetalRatesService);
//# sourceMappingURL=metal-rates.service.js.map