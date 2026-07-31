# Nike-Style Ecommerce Shoe App — Full MERN Stack

A complete MERN (MongoDB, Express, React, Node.js) ecommerce application. The original React frontend has been kept intact and wired up to a brand-new Express + MongoDB backend with secure **JWT (httpOnly cookies) + bcrypt** authentication.

```
project/
├── backend/        Express + MongoDB API (auth, products, cart, orders, contact, users)
├── frontend/        React + Vite storefront (your original UI)
└── package.json     Root scripts to run both together
```

## Quick start

```bash
# 1. Install everything (root, backend, frontend)
npm run install:all

# 2. Configure environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# then edit backend/.env with your MongoDB URI and JWT secrets

# 3. Seed the database with the shoe catalog + an admin account
npm run seed

# 4. Run both frontend and backend together
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Default admin (from seed): the email/password set in `backend/.env` as `ADMIN_EMAIL` / `ADMIN_PASSWORD` (defaults to `admin@shoeapp.com` / `Admin@12345`)

You'll need a running MongoDB instance. Either install MongoDB locally, or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and paste its connection string into `MONGO_URI` in `backend/.env`.

## Authentication design (JWT + httpOnly cookies + bcrypt)

- Passwords are hashed with **bcrypt** (12 salt rounds) in a Mongoose `pre('save')` hook on the `User` model — plaintext passwords are never stored.
- On login/register/refresh, the server issues two **httpOnly cookies**:
  - `accessToken` — short-lived (15 min), used to authorize requests
  - `refreshToken` — long-lived (30 days), used only to mint new access tokens
- Cookies are `httpOnly`, `sameSite`, and `secure` in production, so they can't be read or stolen via JavaScript (XSS-safe).
- The frontend's axios instance (`frontend/src/api/axios.js`) automatically calls `/api/auth/refresh-token` and retries once if a request comes back `401`, so users stay logged in seamlessly.
- `backend/middleware/authMiddleware.js` exposes `protect` (require login), `admin` (require admin role), and `optionalAuth` (attach user if logged in, but don't block guests).

## Every backend API route

### Auth — `/api/auth`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Create account (bcrypt-hashes password, sets JWT cookies) |
| POST | `/login` | Public | Log in (sets JWT cookies) |
| POST | `/logout` | Private | Clears JWT cookies |
| POST | `/refresh-token` | Public (needs refresh cookie) | Issues a new access token |
| GET | `/me` | Private | Get the logged-in user |
| POST | `/forgot-password` | Public | Emails a password reset link |
| PUT | `/reset-password/:token` | Public | Resets password using the emailed token |
| PUT | `/update-password` | Private | Change password while logged in |

### Users — `/api/users`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/profile` | Private | Get own profile |
| PUT | `/profile` | Private | Update own profile |
| POST | `/addresses` | Private | Add a shipping address |
| PUT | `/addresses/:addressId` | Private | Update a shipping address |
| DELETE | `/addresses/:addressId` | Private | Delete a shipping address |
| GET | `/wishlist` | Private | Get wishlist |
| POST | `/wishlist/:productId` | Private | Add product to wishlist |
| DELETE | `/wishlist/:productId` | Private | Remove product from wishlist |
| GET | `/` | Admin | List all users (paginated) |
| GET | `/:id` | Admin | Get a user by id |
| PUT | `/:id` | Admin | Update a user's role/active status |
| DELETE | `/:id` | Admin | Delete a user |

### Products — `/api/products`
| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List/search/filter/sort/paginate products (`?keyword=&style=&category=&minPrice=&maxPrice=&sort=&page=&limit=`) |
| GET | `/meta/styles` | Public | Distinct list of shoe styles (sidebar filters) |
| GET | `/meta/featured` | Public | Featured products for the homepage |
| GET | `/:id` | Public | Get a single product by id or slug |
| POST | `/` | Admin | Create a product |
| PUT | `/:id` | Admin | Update a product |
| DELETE | `/:id` | Admin | Delete a product |
| GET | `/:id/reviews` | Public | Get a product's reviews |
| POST | `/:id/reviews` | Private | Add a review (one per user per product) |
| DELETE | `/:id/reviews/:reviewId` | Private (owner or admin) | Delete a review |

### Cart — `/api/cart` (all routes Private)
| Method | Route | Description |
|---|---|---|
| GET | `/` | Get the logged-in user's cart |
| POST | `/add` | Add an item `{ productId, size, quantity }` |
| PUT | `/update` | Update quantity `{ itemId, quantity }` |
| DELETE | `/remove/:itemId` | Remove one cart item |
| DELETE | `/clear` | Empty the cart |

### Orders — `/api/orders` (all routes Private)
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/` | Private | Checkout — creates an order from the cart, recalculates totals server-side, decrements stock |
| GET | `/myorders` | Private | Get the logged-in user's orders |
| GET | `/` | Admin | Get all orders (paginated) |
| GET | `/:id` | Private (owner or admin) | Get a single order |
| PUT | `/:id/pay` | Private (owner or admin) | Mark order as paid |
| PUT | `/:id/cancel` | Private (owner or admin) | Cancel an order |
| PUT | `/:id/status` | Admin | Update status / tracking / mark delivered |

### Contact — `/api/contact`
| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/` | Public | Submit the Contact Us form |
| GET | `/` | Admin | View all submitted messages |
| PUT | `/:id` | Admin | Update message status (New/Read/Resolved) |
| DELETE | `/:id` | Admin | Delete a message |

### Health check
`GET /api/health` — simple uptime/health check, no auth required.

## Frontend wiring

- `src/api/axios.js` — shared axios instance (`withCredentials: true` so cookies flow both ways) with automatic 401 → refresh-token retry.
- `src/api/*.js` — one small file per resource (`authApi`, `productApi`, `cartApi`, `orderApi`, `contactApi`) — thin wrappers around the endpoints above.
- `src/store/AuthContext.jsx` — new context that loads `/api/auth/me` on app start and exposes `login`, `register`, `logout`.
- `src/store/CartContext.jsx` — now syncs with the backend cart when a user is logged in (falls back to local-only state for guests).
- `Login.jsx` / `Signup.jsx` — call the real auth API.
- `Menu.jsx` / `ProductDetail.jsx` — fetch real products from MongoDB (falling back to the original static `carddata.js` if the backend isn't reachable, so the UI never breaks).
- `Contact.jsx` — submits to `/api/contact` instead of `localStorage`.
- `Checkout.jsx` — places a real order via `/api/orders` and clears the cart server-side.
- `Navbar.jsx` — shows Login/Logout based on real auth state.

## Security features included

- bcrypt password hashing (12 rounds)
- JWT access + refresh tokens in httpOnly, sameSite cookies
- `helmet` security headers
- CORS locked to your frontend origin with credentials
- express-rate-limit on auth endpoints (brute-force protection)
- express-validator input validation on all write endpoints
- Centralized error handler (no stack traces leaked in production)
- Server-side price/stock recalculation at checkout (never trusts client totals)

## Notes

- The seed script (`backend/seed/seedProducts.js`) reuses your existing shoe catalog (`frontend/src/data/carddata.js`) so your MongoDB data matches what you already designed.
- To promote your own user to admin, either edit the `role` field directly in MongoDB, or use the seeded admin account and the `PUT /api/users/:id` endpoint.
