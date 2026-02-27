import React from 'react';
import { BondResult } from '../types/bond';

interface ResultsCardProps {
  result: BondResult | null;
}

const labelMap: Record<NonNullable<BondResult['priceRelation']>, string> = {
  premium: 'Premium (above face value)',
  discount: 'Discount (below face value)',
  at_par: 'At Par (equal to face value)'
};

export const ResultsCard: React.FC<ResultsCardProps> = ({ result }) => {
  if (!result) return null;

  return (
    <div className="card results-card">
      <h2 className="card-title">Results</h2>

      <div className="results-grid">
        <div className="result-item">
          <span className="result-label">Current Yield</span>
          <span className="result-value">{result.currentYield.toFixed(4)}%</span>
        </div>

        <div className="result-item">
          <span className="result-label">Yield to Maturity (YTM)</span>
          <span className="result-value">
            {result.yieldToMaturity.toFixed(4)}%
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Total Interest Over Life</span>
          <span className="result-value">
            {result.totalInterest.toFixed(2)}
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Price Status</span>
          <span className="result-chip">{labelMap[result.priceRelation]}</span>
        </div>
      </div>
    </div>
  );
};
