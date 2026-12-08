# APEX AUTOWORKS API Testing (Thunder Client / Postman)

Base URL: `http://localhost:5000/api`

## 1) Health
- **GET** `/health`
- Expected: `200`, `{ success: true, data: { status: "ok" } }`

## 2) Admin login
- **POST** `/auth/login`
```json
{
  "email": "webtech754@gmail.com",
  "password": "Dildar@123!"
}
```
- Expected: `200`, returns `data.token`

Save token for admin requests:
`Authorization: Bearer <token>`

## 3) Current admin
- **GET** `/auth/me` (admin)
- Expected: `200`

## 4) Create service (admin)
- **POST** `/services`
```json
{
  "title": "Custom Body Kit",
  "categoryKey": "exterior",
  "description": "Body kit installation and paint matching",
  "shortDescription": "Sporty body kit",
  "image": "/images/cars/civic-red-modified.jpg",
  "startingPrice": 85000,
  "priceMax": 250000,
  "estimatedDuration": "2 - 4 days",
  "benefits": ["Sporty look", "Precision fitment"],
  "includes": ["Front lip", "Side skirts"],
  "isActive": true
}
```
- Expected: `201`

## 5) Public services
- **GET** `/services`
- **GET** `/services/custom-body-kit`
- **GET** `/services/category/exterior`

## 6) Create appointment (public)
- **POST** `/appointments`
```json
{
  "customerName": "Ali Khan",
  "email": "ali@example.com",
  "phone": "+923001234567",
  "carBrand": "Honda",
  "carModel": "Civic",
  "carYear": "2022",
  "registrationNumber": "LEA-1234",
  "selectedService": "custom-body-kit",
  "modificationCategory": "exterior",
  "appointmentDate": "2026-12-20",
  "appointmentTime": "10:00 AM",
  "message": "Please confirm by call."
}
```
- Expected: `201`, status `Pending`, reference returned

### Frontend-alias booking payload (also accepted)
```json
{
  "fullName": "Ali Khan",
  "email": "ali@example.com",
  "phone": "+923001234567",
  "carBrand": "Honda",
  "carModel": "Civic",
  "carYear": "2022",
  "serviceId": "custom-body-kit",
  "category": "exterior",
  "preferredDate": "2026-12-20",
  "preferredTime": "11:00 AM",
  "message": "Booked from frontend form"
}
```

## 7) Appointment conflict check
- Repeat same `appointmentDate` + `appointmentTime`
- Expected: `409` conflict

## 8) Availability
- **GET** `/appointments/availability?date=2026-12-20`
- Expected: `200`, booked slot shows `available: false`

## 9) Admin appointment management
- **GET** `/appointments` (admin)
- **GET** `/appointments/:id` (admin)
- **PATCH** `/appointments/:id/status` (admin)
```json
{ "status": "Confirmed" }
```
- **DELETE** `/appointments/:id` (admin)

## 10) Contact
- **POST** `/contact` (public)
```json
{
  "name": "Hamza",
  "email": "hamza@example.com",
  "phone": "+923111111111",
  "subject": "Ceramic coating",
  "message": "I want details for a Corolla ceramic coating package."
}
```
- Admin: `GET /contact`, `PATCH /contact/:id/status` with `{ "status": "Read" }`

## 11) Recommendations / Offers / Testimonials / Gallery
Use same pattern:
- Public GET endpoints
- Admin POST/PUT/PATCH/DELETE endpoints with Bearer token

### Testimonial submit (public)
`POST /api/testimonials`
```json
{
  "customerName": "Sara",
  "review": "Great work and clean installation.",
  "rating": 5,
  "carModel": "Toyota Corolla"
}
```
Expected: created as unapproved (`isApproved: false`)

### Approve testimonial (admin)
`PATCH /api/testimonials/:id/approve`
```json
{ "isApproved": true }
```

## 12) Validation/error cases to verify
- Missing required field -> `400`
- Invalid email/phone/date -> `400`
- Past appointment date -> `400`
- Invalid/expired token -> `401`
- Admin route without token -> `401`
- Unknown route -> `404`
- Duplicate slot booking -> `409`
