"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoldRateModule = void 0;
const common_1 = require("@nestjs/common");
const gold_rate_controller_1 = require("./gold-rate.controller");
const gold_rate_service_1 = require("./gold-rate.service");
let GoldRateModule = class GoldRateModule {
};
exports.GoldRateModule = GoldRateModule;
exports.GoldRateModule = GoldRateModule = __decorate([
    (0, common_1.Module)({
        controllers: [gold_rate_controller_1.GoldRateController],
        providers: [gold_rate_service_1.GoldRateService],
        exports: [gold_rate_service_1.GoldRateService],
    })
], GoldRateModule);
//# sourceMappingURL=gold-rate.module.js.map