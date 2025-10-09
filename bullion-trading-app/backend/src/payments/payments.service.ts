import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from "@nestjs/common";
import { Prisma,$Enums } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePaymentDto, PaymentStatus, PaymentType } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { Payment } from "./entities/payment.entity";
@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async create(
    userId: number,
    createPaymentDto: CreatePaymentDto
  ): Promise<Payment> {
    // For withdrawals, check if user has sufficient balance
    if (createPaymentDto.type === "WITHDRAWAL") {
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { balance: true },
      });

      if (!user) {
        throw new NotFoundException("User not found");
      }

      if (user.balance < createPaymentDto.amount) {
        throw new BadRequestException("Insufficient balance");
      }
    }

    const paymentRecord = await this.prisma.payment.create({
      data: {
        userId,
        status: "PENDING" as PaymentStatus,
        amount: createPaymentDto.amount,
        currency: createPaymentDto.currency,
        type: createPaymentDto.type as PaymentType,
        referenceId: createPaymentDto.referenceId || null,
        metadata: createPaymentDto.metadata || {},
      },
    });

    // Simulate payment processing
    const payment = new Payment({
      ...paymentRecord,
      status: paymentRecord.status as PaymentStatus,
      type: paymentRecord.type as PaymentType,
    });
    await this.processPayment(payment.id);
    return payment;
  }

  async findAll(
    userId: number,
    filters: {
      status?: PaymentStatus;
      type?: PaymentType;
      startDate?: Date;
      endDate?: Date;skip?: number; 
      take?: number;
    } = {}
  ): Promise<Payment[]> {
    const { status, type, startDate, endDate } = filters;
    
    const where: Prisma.PaymentWhereInput = { userId };
    
    if (status) where.status = status;
    if (type) where.type = type;
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = startDate;
      if (endDate) where.createdAt.lte = endDate;
    }

    const payments: Payment[] = await this.prisma.payment.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return payments;
  }

  async findOne(userId: number, id: number): Promise<Payment> {
    const payment = await this.prisma.payment.findFirst({
      where: { id, userId },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }

    return payment;
  }

  async update(
    userId: number,
    id: number,
    updatePaymentDto: UpdatePaymentDto
  ): Promise<Payment> {
    // Check if payment exists and belongs to user
    await this.findOne(userId, id);

    const updateData: Prisma.PaymentUpdateInput = {};
    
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

  async remove(userId: number, id: number): Promise<void> {
    // Check if payment exists and belongs to user
    await this.findOne(userId, id);
    
    await this.prisma.payment.delete({ where: { id } });
  }

  async getBalance(userId: number): Promise<{ balance: number }> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { balance: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return { balance: user.balance };
  }

  private async processPayment(paymentId: number): Promise<void> {
    // Simulate payment processing
    setTimeout(async () => {
      try {
        await this.prisma.payment.update({
          where: { id: paymentId },
          data: { status: 'COMPLETED' as PaymentStatus },
        });
      } catch (error) {
        console.error(`Failed to process payment ${paymentId}:`, error);
      }
    }, 5000);
  }
}