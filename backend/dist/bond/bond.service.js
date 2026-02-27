"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BondService = void 0;
const common_1 = require("@nestjs/common");
const bond_calculation_dto_1 = require("./dto/bond-calculation.dto");
let BondService = class BondService {
    calculate(dto) {
        const { faceValue, annualCouponRate, marketPrice, yearsToMaturity, couponFrequency, startDate } = dto;
        const frequency = couponFrequency === bond_calculation_dto_1.CouponFrequency.ANNUAL ? 1 : 2;
        const periods = yearsToMaturity * frequency;
        const annualCouponRateDecimal = annualCouponRate / 100;
        const couponPerPeriod = (faceValue * annualCouponRateDecimal) / frequency;
        const currentYield = this.calculateCurrentYield(faceValue, annualCouponRateDecimal, marketPrice);
        const totalInterest = couponPerPeriod * periods;
        const priceRelation = this.getPriceRelation(marketPrice, faceValue);
        const yieldToMaturity = this.calculateYTM(faceValue, couponPerPeriod, marketPrice, periods, frequency);
        const cashflows = this.buildCashflowSchedule({
            faceValue,
            couponPerPeriod,
            periods,
            frequency,
            startDate
        });
        return {
            currentYield,
            yieldToMaturity,
            totalInterest,
            priceRelation,
            cashflows
        };
    }
    calculateCurrentYield(faceValue, annualCouponRateDecimal, marketPrice) {
        const annualCouponPayment = faceValue * annualCouponRateDecimal;
        const currentYield = annualCouponPayment / marketPrice;
        return Number((currentYield * 100).toFixed(4));
    }
    calculateYTM(faceValue, couponPerPeriod, marketPrice, periods, frequency) {
        if (periods <= 0) {
            return 0;
        }
        const priceAtRate = (ratePerPeriod) => {
            let pv = 0;
            for (let t = 1; t <= periods; t++) {
                const cf = t === periods ? couponPerPeriod + faceValue : couponPerPeriod;
                pv += cf / Math.pow(1 + ratePerPeriod, t);
            }
            return pv;
        };
        let low = 0;
        let high = 1;
        for (let i = 0; i < 50 && priceAtRate(high) > marketPrice; i++) {
            high *= 2;
        }
        for (let i = 0; i < 100; i++) {
            const mid = (low + high) / 2;
            const priceMid = priceAtRate(mid);
            if (Math.abs(priceMid - marketPrice) < 1e-6) {
                low = high = mid;
                break;
            }
            if (priceMid > marketPrice) {
                low = mid;
            }
            else {
                high = mid;
            }
        }
        const ratePerPeriod = (low + high) / 2;
        const annualYTM = ratePerPeriod * frequency * 100;
        return Number(annualYTM.toFixed(4));
    }
    getPriceRelation(marketPrice, faceValue) {
        if (Math.abs(marketPrice - faceValue) < 1e-6) {
            return 'at_par';
        }
        return marketPrice > faceValue ? 'premium' : 'discount';
    }
    buildCashflowSchedule(params) {
        const { faceValue, couponPerPeriod, periods, frequency, startDate } = params;
        const start = startDate ? new Date(startDate) : new Date();
        const monthsPerPeriod = 12 / frequency;
        const entries = [];
        let cumulativeInterest = 0;
        for (let period = 1; period <= periods; period++) {
            const paymentDate = new Date(start.getTime());
            paymentDate.setMonth(paymentDate.getMonth() + period * monthsPerPeriod);
            cumulativeInterest += couponPerPeriod;
            const isFinal = period === periods;
            const remainingPrincipal = isFinal ? 0 : faceValue;
            entries.push({
                period,
                paymentDate: paymentDate.toISOString().substring(0, 10),
                couponPayment: Number(couponPerPeriod.toFixed(2)),
                cumulativeInterest: Number(cumulativeInterest.toFixed(2)),
                remainingPrincipal: Number(remainingPrincipal.toFixed(2))
            });
        }
        return entries;
    }
};
exports.BondService = BondService;
exports.BondService = BondService = __decorate([
    (0, common_1.Injectable)()
], BondService);
//# sourceMappingURL=bond.service.js.map