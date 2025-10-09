import { PaymentsService } from "./payments.service";
import { CreatePaymentDto, PaymentStatus, PaymentType } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { Payment } from "./entities/payment.entity";
import { Request } from "express";
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    create(req: Request, createPaymentDto: CreatePaymentDto): Promise<Payment>;
    findAll(req: Request, type?: PaymentType, status?: PaymentStatus, skip?: number, take?: number): Promise<Payment[]>;
    getBalance(req: Request): Promise<{
        balance: number;
    }>;
    findOne(req: Request, id: string): Promise<Payment>;
    update(req: Request, id: string, updatePaymentDto: UpdatePaymentDto): Promise<Payment>;
    remove(req: Request, id: string): Promise<{
        message: string;
    }>;
}
