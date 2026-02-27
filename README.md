# Bond Yield Calculator (NestJS + React + TypeScript)

This project is a simple, clean Bond Yield Calculator built with:

- Backend: NestJS (TypeScript)
- Frontend: React + Vite (TypeScript)

## Features

- Inputs:
  - Face value
  - Annual coupon rate (%)
  - Market price
  - Years to maturity
  - Coupon frequency (annual / semi-annual)
- Outputs:
  - Current yield
  - Yield to Maturity (YTM)
  - Total interest earned over life of bond
  - Premium / discount / at-par indicator
- Cash Flow Schedule:
  - Period
  - Payment date
  - Coupon payment
  - Cumulative interest
  - Remaining principal

## Quick Start

### 1. Backend (NestJS)

```bash
cd backend
npm install
npm run start:dev
# Server will run on http://localhost:3000
```

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
# App will be available on http://localhost:5173 (by default)
```

Make sure the backend is running before using the frontend,
or adjust the API base URL in `frontend/src/api/bondApi.ts`.
