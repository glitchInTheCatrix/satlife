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
exports.MetalRatesController = void 0;
const common_1 = require("@nestjs/common");
const metal_rates_service_1 = require("./metal-rates.service");
let MetalRatesController = class MetalRatesController {
    constructor(metalRatesService) {
        this.metalRatesService = metalRatesService;
    }
    async getGoldRate(currency = 'USD') {
        return this.metalRatesService.getGoldRate(currency);
    }
    async getSilverRate(currency = 'USD') {
        return this.metalRatesService.getSilverRate(currency);
    }
    async getRates(currency = 'USD') {
        return this.metalRatesService.getRates(currency);
    }
    async getMetalRate(metal, currency = 'USD') {
        return this.metalRatesService.getRateByMetal(metal, currency);
    }
};
exports.MetalRatesController = MetalRatesController;
__decorate([
    (0, common_1.Get)('gold'),
    __param(0, (0, common_1.Query)('currency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MetalRatesController.prototype, "getGoldRate", null);
__decorate([
    (0, common_1.Get)('silver'),
    __param(0, (0, common_1.Query)('currency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MetalRatesController.prototype, "getSilverRate", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('currency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MetalRatesController.prototype, "getRates", null);
__decorate([
    (0, common_1.Get)(':metal'),
    __param(0, (0, common_1.Param)('metal')),
    __param(1, (0, common_1.Query)('currency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], MetalRatesController.prototype, "getMetalRate", null);
exports.MetalRatesController = MetalRatesController = __decorate([
    (0, common_1.Controller)('rates'),
    __metadata("design:paramtypes", [metal_rates_service_1.MetalRatesService])
], MetalRatesController);
//# sourceMappingURL=metal-rates.controller.js.map