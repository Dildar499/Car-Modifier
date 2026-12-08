# APEX AUTOWORKS Backend

Node.js + Express + MongoDB (Mongoose) REST API for the existing APEX AUTOWORKS React frontend.

## Stack
- Node.js (ES modules)
- Express 5
- MongoDB + Mongoose
- JWT auth (`jsonwebtoken`)
- Password hashing (`bcryptjs`)
- Validation (`express-validator`)
- Security middleware (`helmet`, CORS, rate limiting, request sanitization)
- Optional image uploads (`multer` + Cloudinary config; local-dev can use image URLs/paths)

## Project structure
```text
backend/
  config/         # env + MongoDB connection
  controllers/    # request handlers / business logic
  middleware/     # auth, validation, errors, rate limits, sanitization
  models/         # Mongoose schemas
  routes/         # API routes
  seed/           # admin/content seed scripts
  scripts/        # smoke test
  utils/          # ApiError/ApiResponse/helpers
  validators/     # express-validator rules
  .env.example
  server.js
```

## Setup
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create env file:
   ```bash
   copy .env.example .env
   ```
   (or create it manually)
3. Update `.env` values:
   - `MONGO_URI` (local MongoDB or MongoDB Atlas)
   - `JWT_SECRET` (long random secret)
   - `CLIENT_URL` (frontend URL, default `http://localhost:5173`)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` for first admin seed

## Run
```bash
npm run dev
```
API base URL: `http://localhost:5000/api`  
Health check: `GET /api/health`

## Seed data
Create first admin (no public admin registration):
```bash
npm run seed:admin
```

Seed existing frontend-style content (services/recommendations/offers/testimonials/gallery):
```bash
npm run seed:content
```

## Auth
- Admin login: `POST /api/auth/login`
- Current admin: `GET /api/auth/me` (Bearer token)
- Logout: `POST /api/auth/logout` (stateless JWT; client discards token)

Use header:
```http
Authorization: Bearer <token>
```

## Main API endpoints

### Appointments
- `POST /api/appointments` (public) - create booking
- `GET /api/appointments/availability?date=YYYY-MM-DD` (public) - slot availability
- `GET /api/appointments` (admin)
- `GET /api/appointments/:id` (admin)
- `PATCH /api/appointments/:id/status` (admin)
- `DELETE /api/appointments/:id` (admin)

Booking payload accepts frontend aliases (`fullName`, `serviceId`, `preferredDate`, `preferredTime`, `category`) and also supports API names (`customerName`, `selectedService`, `appointmentDate`, `appointmentTime`, `modificationCategory`).

### Services
- `GET /api/services` (public, supports `category`, `search`)
- `GET /api/services/:id` (public, slug or ObjectId)
- `GET /api/services/category/:category` (public)
- `POST /api/services` (admin)
- `PUT /api/services/:id` (admin)
- `DELETE /api/services/:id` (admin)

### Recommendations
- `GET /api/recommendations` (public)
- `GET /api/recommendations/:id` (public)
- `GET /api/recommendations/category/:category` (public)
- `POST/PUT/DELETE /api/recommendations...` (admin)

### Offers
- `GET /api/offers` (public, active by date)
- `GET /api/offers/active` (public)
- `GET /api/offers/:id` (public)
- `POST/PUT/DELETE /api/offers...` (admin)

### Testimonials
- `GET /api/testimonials` (public, approved only)
- `POST /api/testimonials` (public submission, auto `isApproved:false`)
- `GET /api/testimonials/admin/all` (admin)
- `PATCH /api/testimonials/:id/approve` (admin)
- `PUT/DELETE /api/testimonials/:id` (admin)

### Gallery
- `GET /api/gallery` (public, supports `category`, `carModel`)
- `GET /api/gallery/:id` (public)
- `POST/PUT/DELETE /api/gallery...` (admin)

### Contact
- `POST /api/contact` (public)
- `GET /api/contact` (admin)
- `GET /api/contact/:id` (admin)
- `PATCH /api/contact/:id/status` (admin)
- `DELETE /api/contact/:id` (admin)

## Validation / business rules
- Required-field and format validation via `express-validator`
- Appointment date must be valid ISO `YYYY-MM-DD` and not in the past
- Appointment time must be an allowed slot
- Conflict prevention: same date+time cannot be booked twice (non-cancelled)
- Public registration for admin is disabled

## Error/response format
Success:
```json
{ "success": true, "message": "...", "data": { } }
```

Error:
```json
{ "success": false, "message": "...", "errors": [ ] }
```

## Smoke test (local, no external MongoDB required)
Uses `mongodb-memory-server`:
```bash
npm run test:smoke
```

## Notes for frontend integration
- Frontend should call `VITE_API_URL` (recommended: `http://localhost:5000/api`)
- CORS is configured via `CLIENT_URL`
- Existing frontend asset URLs/paths are supported by storing image URLs/paths in DB (`image`, `beforeImage`, `afterImage`, etc.)
- For Cloudinary uploads later, configure `CLOUDINARY_*` env vars and add an upload route/controller (package is already installed)
