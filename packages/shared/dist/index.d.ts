export declare enum MetalType {
    GOLD = "GOLD",
    SILVER = "SILVER",
    PLATINUM = "PLATINUM",
    PALLADIUM = "PALLADIUM"
}
export declare enum CurrencyType {
    USD = "USD",
    INR = "INR",
    EUR = "EUR",
    GBP = "GBP"
}
export declare enum PaymentStatus {
    PENDING = "PENDING",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED",
    REFUNDED = "REFUNDED"
}
export declare enum PaymentType {
    DEPOSIT = "DEPOSIT",
    WITHDRAWAL = "WITHDRAWAL",
    REFUND = "REFUND",
    FEE = "FEE"
}
export interface User {
    id: number;
    email: string;
    name?: string;
    balance: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface AuthResponse {
    user: User;
    accessToken: string;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}
