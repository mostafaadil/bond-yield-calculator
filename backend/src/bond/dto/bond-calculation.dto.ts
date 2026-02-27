import { IsEnum, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export enum CouponFrequency {
  ANNUAL = 'annual',
  SEMI_ANNUAL = 'semi-annual'
}

export class BondCalculationDto {
  @IsNumber()
  @IsPositive()
  faceValue!: number;

  @IsNumber()
  @IsPositive()
  annualCouponRate!: number; // percent

  @IsNumber()
  @IsPositive()
  marketPrice!: number;

  @IsNumber()
  @IsPositive()
  yearsToMaturity!: number;

  @IsEnum(CouponFrequency)
  couponFrequency!: CouponFrequency;

  @IsOptional()
  @IsString()
  startDate?: string; // ISO date string
}