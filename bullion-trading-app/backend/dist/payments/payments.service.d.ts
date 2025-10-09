import { PrismaService } from "../prisma/prisma.service";
import { CreatePaymentDto, PaymentStatus, PaymentType } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { Payment } from "./entities/payment.entity";
export declare class PaymentsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, createPaymentDto: CreatePaymentDto): Promise<Payment>;
    findAll(userId: number, filters?: {
        status?: PaymentStatus;
        type?: PaymentType;
        startDate?: Date;
        endDate?: Date;
        skip?: number;
        take?: number;
    }): Promise<Payment[]>;
    findOne(userId: number, id: number): Promise<Payment>;
    update(userId: number, id: number, updatePaymentDto: UpdatePaymentDto): Promise<Payment>;
    remove(userId: number, id: number): Promise<void>;
    getBalance(userId: number): Promise<{
        balance: number;
    }>;
    private processPayment;
}
