import React from 'react';
import { CashflowEntry } from '../types/bond';

interface CashflowTableProps {
  cashflows: CashflowEntry[] | undefined;
}

export const CashflowTable: React.FC<CashflowTableProps> = ({ cashflows }) => {
  if (!cashflows || cashflows.length === 0) return null;

  return (
    <div className="card table-card">
      <h2 className="card-title">Cash Flow Schedule</h2>
      <div className="table-wrapper">
        <table className="cashflow-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Payment Date</th>
              <th className="numeric">Coupon Payment</th>
              <th className="numeric">Cumulative Interest</th>
              <th className="numeric">Remaining Principal</th>
            </tr>
          </thead>
          <tbody>
            {cashflows.map((row) => (
              <tr key={row.period}>
                <td>{row.period}</td>
                <td>{row.paymentDate}</td>
                <td className="numeric">{row.couponPayment.toFixed(2)}</td>
                <td className="numeric">{row.cumulativeInterest.toFixed(2)}</td>
                <td className="numeric">{row.remainingPrincipal.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
