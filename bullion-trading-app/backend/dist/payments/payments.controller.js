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
exports.PaymentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const payments_service_1 = require("./payments.service");
const create_payment_dto_1 = require("./dto/create-payment.dto");
const update_payment_dto_1 = require("./dto/update-payment.dto");
let PaymentsController = class PaymentsController {
    constructor(paymentsService) {
        this.paymentsService = paymentsService;
    }
    create(req, createPaymentDto) {
        return this.paymentsService.create(req.user.id, createPaymentDto);
    }
    findAll(req, type, status, skip, take) {
        return this.paymentsService.findAll(req.user.id, {
            type,
            status,
            skip: skip ? +skip : undefined,
            take: take ? +take : undefined,
        });
    }
    getBalance(req) {
        return this.paymentsService.getBalance(req.user.id);
    }
    findOne(req, id) {
        return this.paymentsService.findOne(req.user.id, +id);
    }
    update(req, id, updatePaymentDto) {
        return this.paymentsService.update(req.user.id, +id, updatePaymentDto);
    }
    async remove(req, id) {
        const payment = await this.paymentsService.findOne(req.user.id, +id);
        if (payment.status !== "PENDING") {
            throw new common_1.BadRequestException("Only pending payments can be cancelled");
        }
        await this.paymentsService.update(req.user.id, +id, {
            status: "CANCELLED",
        });
        return { message: "Payment cancelled successfully" };
    }
};
exports.PaymentsController = PaymentsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: "Create a new payment" }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: "The payment has been successfully created.",
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: "Bad request." }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized." }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_payment_dto_1.CreatePaymentDto]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: "Get all payments for the current user with optional filtering",
    }),
    (0, swagger_1.ApiQuery)({ name: "type", enum: ["DEPOSIT", "WITHDRAWAL"], required: false }),
    (0, swagger_1.ApiQuery)({
        name: "status",
        enum: ["PENDING", "COMPLETED", "FAILED", "REFUNDED"],
        required: false,
    }),
    (0, swagger_1.ApiQuery)({ name: "skip", type: Number, required: false }),
    (0, swagger_1.ApiQuery)({ name: "take", type: Number, required: false }),
    (0, swagger_1.ApiResponse)({ status: 200, description: "Return all payments." }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized." }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)("type")),
    __param(2, (0, common_1.Query)("status")),
    __param(3, (0, common_1.Query)("skip")),
    __param(4, (0, common_1.Query)("take")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Number, Number]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)("balance"),
    (0, swagger_1.ApiOperation)({ summary: "Get current user's balance" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Return the current user's balance.",
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized." }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PaymentsController.prototype, "getBalance", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Get a payment by ID" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "Return the payment with the specified ID.",
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized." }),
    (0, swagger_1.ApiResponse)({ status: 403, description: "Forbidden." }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Payment not found." }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Update a payment" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "The payment has been successfully updated.",
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized." }),
    (0, swagger_1.ApiResponse)({ status: 403, description: "Forbidden." }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Payment not found." }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, update_payment_dto_1.UpdatePaymentDto]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, swagger_1.ApiOperation)({ summary: "Cancel a payment" }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: "The payment has been successfully cancelled.",
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: "Cannot cancel a payment that is not pending.",
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: "Unauthorized." }),
    (0, swagger_1.ApiResponse)({ status: 403, description: "Forbidden." }),
    (0, swagger_1.ApiResponse)({ status: 404, description: "Payment not found." }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "remove", null);
exports.PaymentsController = PaymentsController = __decorate([
    (0, swagger_1.ApiTags)("payments"),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)("payments"),
    __metadata("design:paramtypes", [payments_service_1.PaymentsService])
], PaymentsController);
//# sourceMappingURL=payments.controller.js.map