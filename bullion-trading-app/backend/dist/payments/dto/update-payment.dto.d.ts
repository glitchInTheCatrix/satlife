import { CreatePaymentDto, PaymentStatus } from "./create-payment.dto";
declare const UpdatePaymentDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreatePaymentDto>>;
export declare class UpdatePaymentDto extends UpdatePaymentDto_base {
    status?: PaymentStatus;
    metadata?: Record<string, any>;
}
export {};
