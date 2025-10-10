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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoldRateController = void 0;
const common_1 = require("@nestjs/common");
const gold_rate_service_1 = require("./gold-rate.service");
let GoldRateController = class GoldRateController {
    constructor(goldRateService) {
        this.goldRateService = goldRateService;
    }
    async getGoldRate(currency = 'INR', date) {
        if (currency && typeof currency !== 'string') {
            throw new common_1.BadRequestException('Currency must be a string');
        }
        if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            throw new common_1.BadRequestException('Invalid date format. Use YYYY-MM-DD');
        }
        const result = await this.goldRateService.getGoldRate(currency.toUpperCase(), date);
        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch gold rate');
        }
        return {
            success: true,
            data: result.data,
        };
    }
};
exports.GoldRateController = GoldRateController;
__decorate([
    (0, common_1.Get)('gold'),
    __param(0, (0, common_1.Query)('currency')),
    __param(1, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], GoldRateController.prototype, "getGoldRate", null);
exports.GoldRateController = GoldRateController = __decorate([
    (0, common_1.Controller)('rates'),
    __metadata("design:paramtypes", [gold_rate_service_1.GoldRateService])
], GoldRateController);
//# sourceMappingURL=gold-rate.controller.js.map