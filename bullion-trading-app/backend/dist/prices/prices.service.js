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
exports.PricesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PricesService = class PricesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPriceDto) {
        return this.prisma.price.create({
            data: {
                metal: createPriceDto.metal,
                price: createPriceDto.price,
            },
        });
    }
    async findAll(params = {}) {
        const { skip, take, metal } = params;
        const where = metal ? { metal } : undefined;
        return this.prisma.price.findMany({
            skip,
            take,
            where,
            orderBy: {
                timestamp: 'desc',
            },
        });
    }
    async findLatest(metal) {
        const where = metal ? { metal } : undefined;
        const prices = await this.prisma.price.findMany({
            where,
            orderBy: {
                timestamp: "desc",
            },
            take: 1,
        });
        return prices[0] || null;
    }
    async findOne(id) {
        const price = await this.prisma.price.findUnique({
            where: { id },
        });
        if (!price) {
            throw new common_1.NotFoundException(`Price with ID ${id} not found`);
        }
        return price;
    }
    async update(id, updatePriceDto) {
        try {
            return await this.prisma.price.update({
                where: { id },
                data: {
                    metal: updatePriceDto.metal,
                    price: updatePriceDto.price,
                },
            });
        }
        catch (error) {
            if (error.code === "P2025") {
                throw new common_1.NotFoundException(`Price with ID ${id} not found`);
            }
            throw error;
        }
    }
    async remove(id) {
        try {
            await this.prisma.price.delete({
                where: { id },
            });
        }
        catch (error) {
            if (error.code === "P2025") {
                throw new common_1.NotFoundException(`Price with ID ${id} not found`);
            }
            throw error;
        }
    }
};
exports.PricesService = PricesService;
exports.PricesService = PricesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PricesService);
//# sourceMappingURL=prices.service.js.map