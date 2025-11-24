# Appointment Management System API

A robust REST API service for managing medical appointments between doctors and patients. Built with TypeScript, Express.js, and Prisma ORM.

## Features

- 🔐 JWT-based Authentication & Authorization
- 👥 User Role Management (Super Admin, Admin, Doctor, Patient)
- 👨‍⚕️ Doctor Profile & Speciality Management  
- 📅 Appointment Scheduling
- 📊 Doctor Availability Management
- 📧 Email Notifications
- 🗄️ Logging System
- ☁️ Cloudinary Integration for Image Upload

## Tech Stack

- Node.js & Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT for Authentication
- Winston for Logging
- Cloudinary for Image Storage
- Zod for Validation

## Getting Started

### Prerequisites

- Node.js (v14+)
- PostgreSQL
- Yarn/npm

### Installation

1. Clone the repository
2. Install dependencies:

```sh
yarn install
```

3. Create a `.env` file with required environment variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

4. Run database migrations:

```sh
yarn prisma migrate dev
```

### Development

Start the development server:

```sh
yarn dev
```

## API Documentation

### Authentication Routes

- POST `/api/v1/auth/login` - User login
- POST `/api/v1/auth/refresh-token` - Refresh access token
- POST `/api/v1/auth/change-password` - Change password
- POST `/api/v1/auth/forgot-password` - Request password reset
- POST `/api/v1/auth/reset-password` - Reset password

### User Routes

- POST `/api/v1/user/create-admin` - Create admin user
- POST `/api/v1/user/create-doctor` - Create doctor user
- POST `/api/v1/user/create-patient` - Create patient user
- GET `/api/v1/user/me` - Get current user profile

### Doctor Routes

- GET `/api/v1/doctor` - List all doctors
- GET `/api/v1/doctor/:id` - Get doctor details
- PATCH `/api/v1/doctor/:id` - Update doctor profile
- DELETE `/api/v1/doctor/:id` - Delete doctor

### Patient Routes

- GET `/api/v1/patient` - List all patients
- GET `/api/v1/patient/:id` - Get patient details
- PATCH `/api/v1/patient/:id` - Update patient profile
- DELETE `/api/v1/patient/:id` - Delete patient

## Contributing

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## License

MIT License
