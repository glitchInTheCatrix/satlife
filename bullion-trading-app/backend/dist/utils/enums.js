"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyType = exports.MetalType = void 0;
var MetalType;
(function (MetalType) {
    MetalType[MetalType["GOLD"] = 0] = "GOLD";
    MetalType[MetalType["SILVER"] = 1] = "SILVER";
    MetalType[MetalType["PLATINUM"] = 2] = "PLATINUM";
    MetalType[MetalType["PALLADIUM"] = 3] = "PALLADIUM";
})(MetalType || (exports.MetalType = MetalType = {}));
var CurrencyType;
(function (CurrencyType) {
    CurrencyType[CurrencyType["USD"] = 0] = "USD";
    CurrencyType[CurrencyType["INR"] = 1] = "INR";
    CurrencyType[CurrencyType["EUR"] = 2] = "EUR";
    CurrencyType[CurrencyType["GBP"] = 3] = "GBP";
})(CurrencyType || (exports.CurrencyType = CurrencyType = {}));
//# sourceMappingURL=enums.js.map