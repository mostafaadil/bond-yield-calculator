import { BondCalculationInput, BondResult } from '../types/bond';

const API_BASE_URL = 'http://localhost:3000';

export async function calculateBond(payload: BondCalculationInput): Promise<BondResult> {
  const res = await fetch(`${API_BASE_URL}/bonds/calculate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
