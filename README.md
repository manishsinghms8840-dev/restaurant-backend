# Restaurant Backend (Node + TypeScript)

## Quick start

1. Copy `.env.example` to `.env` and fill DB/Redis/JWT values.
2. Install:
   ```
   npm install
   ```
3. Run in dev:
   ```
   npm run dev
   ```
4. The API will be at http://localhost:3000

Endpoints:
- POST /auth/register
- POST /auth/login
- GET /auth/me
- CRUD /restaurants, /restaurants/:id/menu
- POST /orders
Socket.io: clients can join room `order_<orderId>` to receive `orderUpdated` events.

