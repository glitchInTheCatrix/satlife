"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentType = exports.PaymentStatus = exports.CurrencyType = exports.MetalType = void 0;
var MetalType;
(function (MetalType) {
    MetalType["GOLD"] = "GOLD";
    MetalType["SILVER"] = "SILVER";
    MetalType["PLATINUM"] = "PLATINUM";
    MetalType["PALLADIUM"] = "PALLADIUM";
})(MetalType || (exports.MetalType = MetalType = {}));
var CurrencyType;
(function (CurrencyType) {
    CurrencyType["USD"] = "USD";
    CurrencyType["INR"] = "INR";
    CurrencyType["EUR"] = "EUR";
    CurrencyType["GBP"] = "GBP";
})(CurrencyType || (exports.CurrencyType = CurrencyType = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "PENDING";
    PaymentStatus["COMPLETED"] = "COMPLETED";
    PaymentStatus["FAILED"] = "FAILED";
    PaymentStatus["REFUNDED"] = "REFUNDED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var PaymentType;
(function (PaymentType) {
    PaymentType["DEPOSIT"] = "DEPOSIT";
    PaymentType["WITHDRAWAL"] = "WITHDRAWAL";
    PaymentType["REFUND"] = "REFUND";
    PaymentType["FEE"] = "FEE";
})(PaymentType || (exports.PaymentType = PaymentType = {}));
