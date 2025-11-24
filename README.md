# 🏥 Appointment Management System

A comprehensive full-stack medical appointment management system built with modern technologies. This system enables patients to book appointments with doctors while providing administrative capabilities for managing the entire healthcare workflow.

![ERD Diagram](appointment-app-erd.png)

## 🚀 Project Overview

This is a complete appointment management solution consisting of:

- **Backend API**: RESTful API built with Node.js, Express, TypeScript, and Prisma ORM
- **Frontend Web App**: Modern React-based interface built with Next.js and TypeScript
- **Database**: PostgreSQL with well-structured relational design

## 📊 Database Architecture

The system follows a robust relational database design with the following core entities:

### User Management

- **Users**: Core authentication table with role-based access
- **Admins**: Administrative users with system management capabilities
- **Doctors**: Healthcare providers with profiles, specialties, and schedules
- **Patients**: End users who book appointments

### Appointment System

- **Appointments**: Central appointment records linking patients with doctors
- **Schedules**: Time slot management for appointments
- **DoctorSchedules**: Doctor availability and booking status
- **Specialities**: Medical specializations for doctors

### Key Relationships

- One-to-One: User ↔ Admin/Doctor/Patient
- Many-to-Many: Doctor ↔ Speciality (via DoctorSpecialities)
- One-to-Many: Doctor → Appointments, Patient → Appointments
- Complex scheduling system linking Schedules, DoctorSchedules, and Appointments

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT
- **File Storage**: Cloudinary
- **Logging**: Winston
- **Validation**: Zod

### Frontend

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **UI Components**: Custom component library

## 🏗️ Project Structure

```
appointment-app/
├── appointment-backend/          # API Server
│   ├── prisma/                  # Database schema & migrations
│   ├── src/
│   │   ├── app/                 # Application logic
│   │   │   ├── middlewares/     # Auth, validation, error handling
│   │   │   ├── modules/         # Feature modules (Auth, Doctor, Patient, etc.)
│   │   │   └── routes/          # API route definitions
│   │   ├── config/              # Configuration files
│   │   ├── errors/              # Error handling utilities
│   │   ├── helpers/             # Utility functions
│   │   ├── interfaces/          # TypeScript interfaces
│   │   └── shared/              # Shared utilities
│   └── logs/                    # Application logs
└── appointment-frontend/         # Next.js Web Application
    ├── src/
    │   ├── app/                 # App Router pages
    │   ├── components/          # Reusable UI components
    │   ├── redux/               # State management
    │   ├── services/            # API services
    │   ├── types/               # TypeScript type definitions
    │   └── utils/               # Utility functions
    └── public/                  # Static assets
```

## 🔐 User Roles & Permissions

The system implements a hierarchical role-based access control:

1. **Super Admin**: Full system access and user management
2. **Admin**: User management and system oversight
3. **Doctor**: Profile management, schedule management, appointment handling
4. **Patient**: Profile management, appointment booking, appointment history

## 🌟 Key Features

### Authentication & Security

- JWT-based authentication with refresh tokens
- Role-based authorization
- Password encryption and secure reset functionality
- Protected routes and middleware validation

### Doctor Management

- Comprehensive doctor profiles with specializations
- Medical registration and qualification tracking
- Flexible appointment fee structure
- Schedule and availability management

### Patient Experience

- Easy registration and profile management
- Browse doctors by specialty
- Real-time appointment booking
- Appointment history and status tracking

### Appointment System

- Dynamic schedule generation with time slots
- Conflict-free booking system
- Appointment status management (Pending, Confirmed, Cancelled, Completed)
- Doctor availability tracking

### Administrative Features

- User role management
- System-wide appointment oversight
- Comprehensive logging and audit trails
- File upload and image management

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- PostgreSQL (v12+)
- Yarn or npm
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd appointment-app
   ```

2. **Backend Setup**

   ```bash
   cd appointment-backend
   yarn install

   # Configure environment variables
   cp .env.example .env
   # Edit .env with your database and Cloudinary credentials

   # Run database migrations
   yarn prisma migrate dev

   # Start the development server
   yarn dev
   ```

3. **Frontend Setup**

   ```bash
   cd appointment-frontend
   yarn install

   # Configure environment variables
   cp .env.local.example .env.local
   # Edit .env.local with your API endpoints

   # Start the development server
   yarn dev
   ```

### Environment Variables

**Backend (.env)**

```env
DATABASE_URL="postgresql://user:password@localhost:5432/appointment_db"
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_jwt_refresh_secret
JWT_REFRESH_EXPIRES_IN=365d

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

NODE_ENV=development
PORT=5000
```

**Frontend (.env.local)**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📱 API Endpoints

### Authentication

- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh-token` - Refresh access token
- `POST /api/v1/auth/change-password` - Change password
- `POST /api/v1/auth/forgot-password` - Request password reset

### User Management

- `POST /api/v1/user/create-admin` - Create admin user
- `POST /api/v1/user/create-doctor` - Create doctor user
- `POST /api/v1/user/create-patient` - Create patient user
- `GET /api/v1/user/me` - Get current user profile

### Doctors

- `GET /api/v1/doctor` - List doctors with filtering
- `GET /api/v1/doctor/:id` - Get doctor details
- `PATCH /api/v1/doctor/:id` - Update doctor profile
- `DELETE /api/v1/doctor/:id` - Soft delete doctor

### Appointments

- `POST /api/v1/appointment` - Create new appointment
- `GET /api/v1/appointment` - Get appointments (filtered by user role)
- `GET /api/v1/appointment/:id` - Get appointment details
- `PATCH /api/v1/appointment/:id` - Update appointment status

### Schedules

- `POST /api/v1/schedule` - Create schedule slots
- `GET /api/v1/schedule` - Get available schedules
- `GET /api/v1/doctor-schedule` - Get doctor schedules

For complete API documentation, visit the backend README or check the route files.

## 🧪 Development

### Database Operations

```bash
# Generate Prisma client
yarn prisma generate

# Reset database
yarn prisma migrate reset

# View data in Prisma Studio
yarn prisma studio

# Deploy migrations to production
yarn prisma migrate deploy
```

### Testing

```bash
# Run backend tests
cd appointment-backend
yarn test

# Run frontend tests
cd appointment-frontend
yarn test
```

## 📦 Deployment

### Backend Deployment

1. Set up PostgreSQL database
2. Configure environment variables
3. Run migrations: `yarn prisma migrate deploy`
4. Build and start: `yarn build && yarn start`

### Frontend Deployment

1. Configure API endpoints
2. Build the application: `yarn build`
3. Deploy to Vercel, Netlify, or similar platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes and add tests
4. Commit your changes: `git commit -m 'Add new feature'`
5. Push to the branch: `git push origin feature/new-feature`
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in the GitHub repository
- Check the existing documentation
- Review the API endpoints and database schema

## 🔄 Version History

- **v1.0.0** - Initial release with core appointment management features
- **v1.1.0** - Enhanced user interface and additional API endpoints
- **v1.2.0** - Improved scheduling system and notification features

---

**Made with ❤️ for better healthcare management**
