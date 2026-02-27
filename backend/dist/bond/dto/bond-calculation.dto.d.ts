export declare enum CouponFrequency {
    ANNUAL = "annual",
    SEMI_ANNUAL = "semi-annual"
}
export declare class BondCalculationDto {
    faceValue: number;
    annualCouponRate: number;
    marketPrice: number;
    yearsToMaturity: number;
    couponFrequency: CouponFrequency;
    startDate?: string;
}
