# SmartPark CRPMS

Professional full-stack Car Repair Management System for SmartPark.

## Structure

- `backend-project`: Express, MongoDB, session authentication, validations, CRUD, reporting.
- `frontend-project`: React, Vite, Tailwind CSS, animated top navigation, modal forms, reports.

## Backend Setup

1. Copy `backend-project/.env.example` to `backend-project/.env`
2. Set your MongoDB connection string and session secret
3. Install dependencies
4. Run `npm run dev` inside `backend-project`

Default seeded manager credentials:

- Username: `admin`
- Password: `Admin@12345`

## Frontend Setup

1. Copy `frontend-project/.env.example` to `frontend-project/.env`
2. Install dependencies
3. Run `npm run dev` inside `frontend-project`

## Main Features

- Session-based login with hashed password storage
- Top bar navigation instead of sidebar
- Professional, iconized, animated UI
- Modal-based forms for clean data entry
- Strong backend validation with business rules
- Car, Service, ServiceRecord, Payment modules
- Service bill and daily service payment reports
- Deployment-ready environment configuration
