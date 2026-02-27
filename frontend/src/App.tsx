import React, { useState } from 'react';
import { BondForm } from './components/BondForm';
import { ResultsCard } from './components/ResultsCard';
import { CashflowTable } from './components/CashflowTable';
import { BondCalculationInput, BondResult } from './types/bond';
import { calculateBond } from './api/bondApi';
import './styles.css';

export const App: React.FC = () => {
  const [result, setResult] = useState<BondResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async (input: BondCalculationInput) => {
    try {
      setLoading(true);
      setError(null);
      const res = await calculateBond(input);
      setResult(res);
    } catch (e) {
      console.error(e);
      setError('Something went wrong while calculating. Please try again.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-inner">
        <header className="page-header">
          <div className="logo-circle">B</div>
          <div>
            <h1 className="brand-title">Bond Yield Studio</h1>
            <p className="brand-subtitle">
              A simple, lovely way to explore bond yields.
            </p>
          </div>
        </header>

        <BondForm onCalculate={handleCalculate} loading={loading} />

        {error && <div className="error-banner">{error}</div>}

        <ResultsCard result={result} />
        <CashflowTable cashflows={result?.cashflows} />

        <footer className="page-footer">
          <span>Built with React, NestJS &amp; TypeScript</span>
        </footer>
      </div>
    </div>
  );
};
