export type PriceRelation = 'premium' | 'discount' | 'at_par';
export interface CashflowEntry {
    period: number;
    paymentDate: string;
    couponPayment: number;
    cumulativeInterest: number;
    remainingPrincipal: number;
}
export interface BondResult {
    currentYield: number;
    yieldToMaturity: number;
    totalInterest: number;
    priceRelation: PriceRelation;
    cashflows: CashflowEntry[];
}
