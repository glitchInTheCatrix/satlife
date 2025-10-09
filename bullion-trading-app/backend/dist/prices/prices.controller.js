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
exports.PricesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const prices_service_1 = require("./prices.service");
const create_price_dto_1 = require("./dto/create-price.dto");
const update_price_dto_1 = require("./dto/update-price.dto");
const client_1 = require("@prisma/client");
let PricesController = class PricesController {
    constructor(pricesService) {
        this.pricesService = pricesService;
    }
    create(createPriceDto) {
        return this.pricesService.create(createPriceDto);
    }
    findAll(metal, skip, take) {
        return this.pricesService.findAll({
            metal,
            skip: skip ? +skip : undefined,
            take: take ? +take : undefined,
        });
    }
    findLatest(metal) {
        return this.pricesService.findLatest(metal);
    }
    findOne(id) {
        return this.pricesService.findOne(+id);
    }
    update(id, updatePriceDto) {
        return this.pricesService.update(+id, updatePriceDto);
    }
    remove(id) {
        return this.pricesService.remove(+id);
    }
};
exports.PricesController = PricesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new price entry" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "The price has been successfully created.",
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Bad request." }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_price_dto_1.CreatePriceDto]),
    __metadata("design:returntype", Promise)
], PricesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: "Get all prices with optional filtering" }),
    (0, swagger_1.ApiQuery)({
        name: "metal",
        enum: ["GOLD", "SILVER", "PLATINUM", "PALLADIUM"],
        required: false,
    }),
    (0, swagger_1.ApiQuery)({ name: "skip", type: Number, required: false }),
    (0, swagger_1.ApiQuery)({ name: "take", type: Number, required: false }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Return all prices." }),
    __param(0, (0, common_1.Query)("metal")),
    __param(1, (0, common_1.Query)("skip")),
    __param(2, (0, common_1.Query)("take")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", Promise)
], PricesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("latest"),
    (0, swagger_1.ApiOperation)({ summary: "Get the latest price" }),
    (0, swagger_1.ApiQuery)({
        name: "metal",
        enum: ["GOLD", "SILVER", "PLATINUM", "PALLADIUM"],
        required: false,
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Return the latest price." }),
    __param(0, (0, common_1.Query)("metal")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PricesController.prototype, "findLatest", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a price by ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Return the price with the specified ID.",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Price not found." }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PricesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update a price" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "The price has been successfully updated.",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Price not found." }),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_price_dto_1.UpdatePriceDto]),
    __metadata("design:returntype", Promise)
], PricesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Delete a price" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "The price has been successfully deleted.",
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Price not found." }),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PricesController.prototype, "remove", null);
exports.PricesController = PricesController = __decorate([
    (0, swagger_1.ApiTags)("prices"),
    (0, common_1.Controller)("prices"),
    __metadata("design:paramtypes", [prices_service_1.PricesService])
], PricesController);
//# sourceMappingURL=prices.controller.js.map