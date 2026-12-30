# Airline Operations & Passenger Management System

Full-stack React/Vite + Express/MongoDB airline operations application.

## Requirements
- Node.js 20+
- MongoDB 6+ (local or Atlas)

## Setup
1. Copy `backend/.env.example` to `backend/.env` and configure MongoDB/JWT values.
2. In a terminal:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. In another terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

## First administrator
Register the first user through `/register`, then promote that user to `Super Admin` directly in MongoDB. Public registration deliberately creates only `Airport Staff` accounts.

## Roles
- Super Admin: all resources and administration
- Operations Manager: flight/aircraft/airport/disruption/operational resources
- Customer Service Agent: passengers, bookings, baggage, payments/refunds, support
- Airport Staff: check-in, boarding, baggage and read access to flight/booking data

## Notes
Payments, refunds, identity checks, notifications and airline integrations are simulated.
Use fictional passenger/passport data only. This is an assessment/demo system, not a certified airline reservation platform.
