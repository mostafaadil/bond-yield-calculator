import React, { useState } from 'react';
import { BondCalculationInput } from '../types/bond';

interface BondFormProps {
  onCalculate: (input: BondCalculationInput) => void;
  loading: boolean;
}

export const BondForm: React.FC<BondFormProps> = ({ onCalculate, loading }) => {
  const [faceValue, setFaceValue] = useState(1000);
  const [annualCouponRate, setAnnualCouponRate] = useState(5);
  const [marketPrice, setMarketPrice] = useState(950);
  const [yearsToMaturity, setYearsToMaturity] = useState(5);
  const [couponFrequency, setCouponFrequency] =
    useState<'annual' | 'semi-annual'>('annual');
  const [startDate, setStartDate] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: BondCalculationInput = {
      faceValue,
      annualCouponRate,
      marketPrice,
      yearsToMaturity,
      couponFrequency,
      startDate: startDate || undefined
    };
    onCalculate(payload);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1 className="card-title">Bond Yield Calculator</h1>
      <p className="card-subtitle">
        Enter the bond details below to see yields and cash flow schedule.
      </p>

      <div className="form-grid">
        <label className="form-field">
          <span>Face Value</span>
          <input
            type="number"
            step="0.01"
            value={faceValue}
            onChange={(e) => setFaceValue(Number(e.target.value))}
            required
          />
        </label>

        <label className="form-field">
          <span>Annual Coupon Rate (%)</span>
          <input
            type="number"
            step="0.01"
            value={annualCouponRate}
            onChange={(e) => setAnnualCouponRate(Number(e.target.value))}
            required
          />
        </label>

        <label className="form-field">
          <span>Market Price</span>
          <input
            type="number"
            step="0.01"
            value={marketPrice}
            onChange={(e) => setMarketPrice(Number(e.target.value))}
            required
          />
        </label>

        <label className="form-field">
          <span>Years to Maturity</span>
          <input
            type="number"
            step="0.5"
            value={yearsToMaturity}
            onChange={(e) => setYearsToMaturity(Number(e.target.value))}
            required
          />
        </label>

        <label className="form-field">
          <span>Coupon Frequency</span>
          <select
            value={couponFrequency}
            onChange={(e) =>
              setCouponFrequency(e.target.value as 'annual' | 'semi-annual')
            }
          >
            <option value="annual">Annual</option>
            <option value="semi-annual">Semi-annual</option>
          </select>
        </label>

        <label className="form-field">
          <span>Start Date (optional)</span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>
      </div>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? 'Calculating…' : 'Calculate'}
      </button>
    </form>
  );
};
