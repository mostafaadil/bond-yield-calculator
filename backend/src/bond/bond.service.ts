import { Injectable } from '@nestjs/common';
import { BondCalculationDto, CouponFrequency } from './dto/bond-calculation.dto';
import { BondResult, CashflowEntry, PriceRelation } from './types/bond-result.type';

@Injectable()
export class BondService {
  calculate(dto: BondCalculationDto): BondResult {
    const {
      faceValue,
      annualCouponRate,
      marketPrice,
      yearsToMaturity,
      couponFrequency,
      startDate
    } = dto;

    const frequency = couponFrequency === CouponFrequency.ANNUAL ? 1 : 2;
    const periods = yearsToMaturity * frequency;
    const annualCouponRateDecimal = annualCouponRate / 100;
    const couponPerPeriod = (faceValue * annualCouponRateDecimal) / frequency;

    const currentYield = this.calculateCurrentYield(
      faceValue,
      annualCouponRateDecimal,
      marketPrice
    );

    const totalInterest = couponPerPeriod * periods;
    const priceRelation: PriceRelation = this.getPriceRelation(marketPrice, faceValue);

    const yieldToMaturity = this.calculateYTM(
      faceValue,
      couponPerPeriod,
      marketPrice,
      periods,
      frequency
    );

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

  private calculateCurrentYield(
    faceValue: number,
    annualCouponRateDecimal: number,
    marketPrice: number
  ): number {
    const annualCouponPayment = faceValue * annualCouponRateDecimal;
    const currentYield = annualCouponPayment / marketPrice;
    return Number((currentYield * 100).toFixed(4));
  }

  // Bisection method for YTM (annualized)
  private calculateYTM(
    faceValue: number,
    couponPerPeriod: number,
    marketPrice: number,
    periods: number,
    frequency: number
  ): number {
    if (periods <= 0) {
      return 0;
    }

    const priceAtRate = (ratePerPeriod: number): number => {
      let pv = 0;
      for (let t = 1; t <= periods; t++) {
        const cf = t === periods ? couponPerPeriod + faceValue : couponPerPeriod;
        pv += cf / Math.pow(1 + ratePerPeriod, t);
      }
      return pv;
    };

    let low = 0;
    let high = 1; // 100% per period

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
      } else {
        high = mid;
      }
    }

    const ratePerPeriod = (low + high) / 2;
    const annualYTM = ratePerPeriod * frequency * 100;
    return Number(annualYTM.toFixed(4));
  }

  private getPriceRelation(marketPrice: number, faceValue: number): PriceRelation {
    if (Math.abs(marketPrice - faceValue) < 1e-6) {
      return 'at_par';
    }
    return marketPrice > faceValue ? 'premium' : 'discount';
  }

  private buildCashflowSchedule(params: {
    faceValue: number;
    couponPerPeriod: number;
    periods: number;
    frequency: number;
    startDate?: string;
  }): CashflowEntry[] {
    const { faceValue, couponPerPeriod, periods, frequency, startDate } = params;

    const start = startDate ? new Date(startDate) : new Date();
    const monthsPerPeriod = 12 / frequency;

    const entries: CashflowEntry[] = [];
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
}
