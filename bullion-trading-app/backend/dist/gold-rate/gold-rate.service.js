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
exports.GoldRateService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const config_1 = require("@nestjs/config");
let GoldRateService = class GoldRateService {
    constructor(configService) {
        this.configService = configService;
        this.baseUrl = 'https://www.goldapi.io/api';
        this.apiKey = this.configService.get('RATE_API_KEY');
        if (!this.apiKey) {
            throw new Error('RATE_API_KEY is not configured');
        }
    }
    async getGoldRate(currency = 'INR', date) {
        try {
            const url = date
                ? `${this.baseUrl}/XAU/${currency}/${date}`
                : `${this.baseUrl}/XAU/${currency}`;
            const response = await axios_1.default.get(url, {
                headers: {
                    'x-access-token': this.apiKey,
                    'Content-Type': 'application/json',
                },
            });
            return {
                success: true,
                data: {
                    metal: response.data.metal,
                    currency: response.data.currency,
                    rate: response.data.price,
                    unit: 'per troy ounce',
                    timestamp: response.data.timestamp,
                    date: response.data.date,
                },
            };
        }
        catch (error) {
            console.error('Gold API Error:', error.message);
            return {
                success: false,
                error: error.response?.data?.message || 'Failed to fetch gold rates',
            };
        }
    }
};
exports.GoldRateService = GoldRateService;
exports.GoldRateService = GoldRateService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GoldRateService);
//# sourceMappingURL=gold-rate.service.js.map