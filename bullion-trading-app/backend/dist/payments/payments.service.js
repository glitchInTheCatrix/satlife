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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const payment_entity_1 = require("./entities/payment.entity");
let PaymentsService = class PaymentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, createPaymentDto) {
        if (createPaymentDto.type === "WITHDRAWAL") {
            const user = await this.prisma.user.findUnique({
                where: { id: userId },
                select: { balance: true },
            });
            if (!user) {
                throw new common_1.NotFoundException("User not found");
            }
            if (user.balance < createPaymentDto.amount) {
                throw new common_1.BadRequestException("Insufficient balance");
            }
        }
        const paymentRecord = await this.prisma.payment.create({
            data: {
                userId,
                status: "PENDING",
                amount: createPaymentDto.amount,
                currency: createPaymentDto.currency,
                type: createPaymentDto.type,
                referenceId: createPaymentDto.referenceId || null,
                metadata: createPaymentDto.metadata || {},
            },
        });
        const payment = new payment_entity_1.Payment({
            ...paymentRecord,
            status: paymentRecord.status,
            type: paymentRecord.type,
        });
        await this.processPayment(payment.id);
        return payment;
    }
    async findAll(userId, filters = {}) {
        const { status, type, startDate, endDate } = filters;
        const where = { userId };
        if (status)
            where.status = status;
        if (type)
            where.type = type;
        if (startDate || endDate) {
            where.createdAt = {};
            if (startDate)
                where.createdAt.gte = startDate;
            if (endDate)
                where.createdAt.lte = endDate;
        }
        const payments = await this.prisma.payment.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });
        return payments;
    }
    async findOne(userId, id) {
        const payment = await this.prisma.payment.findFirst({
            where: { id, userId },
        });
        if (!payment) {
            throw new common_1.NotFoundException(`Payment with ID ${id} not found`);
        }
        return payment;
    }
    async update(userId, id, updatePaymentDto) {
        await this.findOne(userId, id);
        const updateData = {};
        if (updatePaymentDto.status) {
            updateData.status = updatePaymentDto.status;
        }
        if (updatePaymentDto.metadata) {
            updateData.metadata = updatePaymentDto.metadata;
        }
        const updatedPayment = await this.prisma.payment.update({
            where: { id },
            data: updateData,
        });
        return updatedPayment;
    }
    async remove(userId, id) {
        await this.findOne(userId, id);
        await this.prisma.payment.delete({ where: { id } });
    }
    async getBalance(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { balance: true },
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return { balance: user.balance };
    }
    async processPayment(paymentId) {
        setTimeout(async () => {
            try {
                await this.prisma.payment.update({
                    where: { id: paymentId },
                    data: { status: 'COMPLETED' },
                });
            }
            catch (error) {
                console.error(`Failed to process payment ${paymentId}:`, error);
            }
        }, 5000);
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map