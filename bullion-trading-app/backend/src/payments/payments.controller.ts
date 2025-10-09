import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Req,
  BadRequestException,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { PaymentsService } from "./payments.service";
import {
  CreatePaymentDto,
  PaymentStatus,
  PaymentType,
} from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { Payment } from "./entities/payment.entity";
import { Request } from "express";

@ApiTags("payments")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new payment" })
  @ApiResponse({
    status: 201,
    description: "The payment has been successfully created.",
  })
  @ApiResponse({ status: 400, description: "Bad request." })
  @ApiResponse({ status: 401, description: "Unauthorized." })
  create(
    @Req() req: Request,
    @Body() createPaymentDto: CreatePaymentDto
  ): Promise<Payment> {
    return this.paymentsService.create(req.user.id, createPaymentDto);
  }

  @Get()
  @ApiOperation({
    summary: "Get all payments for the current user with optional filtering",
  })
  @ApiQuery({ name: "type", enum: ["DEPOSIT", "WITHDRAWAL"], required: false })
  @ApiQuery({
    name: "status",
    enum: ["PENDING", "COMPLETED", "FAILED", "REFUNDED"],
    required: false,
  })
  @ApiQuery({ name: "skip", type: Number, required: false })
  @ApiQuery({ name: "take", type: Number, required: false })
  @ApiResponse({ status: 200, description: "Return all payments." })
  @ApiResponse({ status: 401, description: "Unauthorized." })
  findAll(
    @Req() req: Request,
    @Query("type") type?: PaymentType,
    @Query("status") status?: PaymentStatus,
    @Query("skip") skip?: number,
    @Query("take") take?: number
  ): Promise<Payment[]> {
    return this.paymentsService.findAll(req.user.id, {
      type,
      status,
      skip: skip ? +skip : undefined,
      take: take ? +take : undefined,
    });
  }

  @Get("balance")
  @ApiOperation({ summary: "Get current user's balance" })
  @ApiResponse({
    status: 200,
    description: "Return the current user's balance.",
  })
  @ApiResponse({ status: 401, description: "Unauthorized." })
  getBalance(@Req() req: Request) {
    return this.paymentsService.getBalance(req.user.id);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a payment by ID" })
  @ApiResponse({
    status: 200,
    description: "Return the payment with the specified ID.",
  })
  @ApiResponse({ status: 401, description: "Unauthorized." })
  @ApiResponse({ status: 403, description: "Forbidden." })
  @ApiResponse({ status: 404, description: "Payment not found." })
  findOne(@Req() req: Request, @Param("id") id: string): Promise<Payment> {
    return this.paymentsService.findOne(req.user.id, +id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a payment" })
  @ApiResponse({
    status: 200,
    description: "The payment has been successfully updated.",
  })
  @ApiResponse({ status: 401, description: "Unauthorized." })
  @ApiResponse({ status: 403, description: "Forbidden." })
  @ApiResponse({ status: 404, description: "Payment not found." })
  update(
    @Req() req: Request,
    @Param("id") id: string,
    @Body() updatePaymentDto: UpdatePaymentDto
  ): Promise<Payment> {
    return this.paymentsService.update(req.user.id, +id, updatePaymentDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Cancel a payment" })
  @ApiResponse({
    status: 200,
    description: "The payment has been successfully cancelled.",
  })
  @ApiResponse({
    status: 400,
    description: "Cannot cancel a payment that is not pending.",
  })
  @ApiResponse({ status: 401, description: "Unauthorized." })
  @ApiResponse({ status: 403, description: "Forbidden." })
  @ApiResponse({ status: 404, description: "Payment not found." })
  async remove(
    @Req() req: Request,
    @Param("id") id: string
  ): Promise<{ message: string }> {
    // First verify the payment exists and belongs to the user
    const payment = await this.paymentsService.findOne(req.user.id, +id);

    // Only allow cancellation of pending payments
    if (payment.status !== "PENDING") {
      throw new BadRequestException("Only pending payments can be cancelled");
    }

    await this.paymentsService.update(req.user.id, +id, {
      status: "CANCELLED" as PaymentStatus,
    });

    return { message: "Payment cancelled successfully" };
  }
}
