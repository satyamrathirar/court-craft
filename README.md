# CourtCraft – Multi-Resource Badminton Court Booking System

## Overview

CourtCraft is a full-stack badminton court booking platform that allows users to book courts along with optional equipment and coaches in a single atomic booking. The system dynamically calculates pricing based on configurable rules stored in the database, such as peak hours, weekends, and court type.

This project was built as a **system design and full-stack assignment**, with emphasis on clean data modeling, modular backend logic, and a clear end-to-end booking flow.

---

## Features

### User Features
- View available badminton courts by date and time slot
- Book **1 or 2 consecutive hourly slots** (e.g., 8–10)
- Select indoor or outdoor courts
- Optionally add:
  - Equipment (subject to inventory)
  - Coach (subject to individual availability)
- Live price preview with detailed breakdown
- Confirm booking
- View booking history
- Cancel bookings

---

## Admin Configuration (Database-Driven)

The system supports admin configuration **without a dedicated admin UI**, as allowed by the assignment.

Admins can manage the following directly via the database:

- Courts (add / edit / enable / disable)
- Equipment inventory and pricing
- Coach profiles and **individual availability**
- Pricing rules (create, enable/disable, modify)

All pricing and availability logic is driven by database configuration — **no business rules are hardcoded in the application layer**.

---

## System Design

### High-Level Architecture

```
Frontend (React, Vite)
        |
        v
Backend (Node.js, Express)
        |
        v
Database (MariaDB)
```

---

### Key Design Decisions

- **Time-range based bookings** using `start_hour` and `end_hour`
- Support for **multi-resource booking** (court + equipment + coach)
- **Atomic booking transactions** (all resources reserved or none)
- **Config-driven pricing engine** using database rules
- Coach availability modeled separately from bookings
- Clean separation between:
  - availability logic
  - pricing logic
  - booking logic

---

## Database Schema (Core Tables)

### Core Entities
- `courts(id, name, type, is_active)`
- `equipment(id, name, price_per_hour, total_quantity, is_active)`
- `coaches(id, name, hourly_rate, is_active)`
- `coach_availability(id, coach_id, day_of_week, start_hour, end_hour)`
- `pricing_rules(id, name, rule_type, condition_json, modifier_type, modifier_value, is_active)`
- `bookings(id, date, start_hour, end_hour, total_price, status, court_id, coach_id)`
- `booking_equipment(booking_id, equipment_id, quantity)`

---

## Pricing Engine

Pricing is calculated dynamically using **active pricing rules stored in the database**.

### Rule Model
Each pricing rule defines:
- **rule_type**: `TIME`, `DAY`, `RESOURCE`
- **condition_json**: JSON conditions (e.g. peak hours, weekend, indoor court)
- **modifier_type**:
  - `MULTIPLIER` → proportional increase
  - `FLAT` → fixed surcharge
- **modifier_value**

### Example Rules
- Peak hours (6–9 PM): `MULTIPLIER 1.5`
- Weekend: `MULTIPLIER 1.3`
- Indoor court premium: `FLAT +200`
- Coach fee: hourly rate × duration
- Equipment fee: hourly rate × quantity × duration

Multiple rules **stack** to produce the final price.

---

## Backend Architecture

```
backend/
 ├── src/
 │   ├── app.js
 │   ├── db.js
 │   ├── routes.js
 │   ├── availability/
 │   │   └── availability.service.js
 │   ├── pricing/
 │   │   └── pricing.service.js
 │   ├── booking/
 │   │   ├── booking.controller.js
 │   │   └── booking.service.js
 │   └── coach/
 │       └── coach.service.js
 └── package.json
```

### Core APIs
- `GET /availability?date=YYYY-MM-DD`
- `GET /coaches`
- `POST /pricing/preview`
- `POST /bookings`
- `GET /bookings`
- `DELETE /bookings/:id`

---

## Frontend Architecture

```
frontend/
 ├── src/
 │   ├── components/
 │   │   ├── DatePicker.jsx
 │   │   ├── SlotSelector.jsx
 │   │   ├── CourtSelector.jsx
 │   │   ├── EquipmentSelector.jsx
 │   │   ├── CoachSelector.jsx
 │   │   └── PriceBreakdown.jsx
 │   ├── pages/
 │   │   ├── BookingPage.jsx
 │   │   └── HistoryPage.jsx
 │   └── App.jsx
```

---

## Technology Stack

### Backend
- Node.js
- Express.js
- MariaDB
- `mysql2` driver

### Frontend
- React
- Vite
- Fetch API

---

## Deployment

- **Backend + Database**: Railway
- **Frontend**: Vercel

---

## Conclusion

CourtCraft demonstrates a scalable, configurable booking system with strong emphasis on system design, transactional integrity, and separation of concerns.
