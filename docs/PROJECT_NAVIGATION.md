# ReparaYa - Project Navigation Guide

This guide helps you quickly find any file or functionality in the codebase.

## Quick Links

| Need to... | Go to... |
|------------|----------|
| Understand the project | [README.md](../README.md), [openspec/project.md](../openspec/project.md) |
| See tasks/sprints | [openspec/openspec_tasks.md](../openspec/openspec_tasks.md) |
| Set up locally | [README.md#quick-start](../README.md#quick-start) |
| Deploy to AWS | [infrastructure/terraform/](../infrastructure/terraform/) |
| Find an API endpoint | [backend/src/routes/](../backend/src/routes/) |
| Find a React page | [frontend/src/pages/](../frontend/src/pages/) |
| Understand database schema | [backend/prisma/schema.prisma](../backend/prisma/schema.prisma) |

## Directory Structure Map

### Root Level
```
ProyectoFinal/
├── .env.example          # Environment variables template
├── .gitignore           # Git ignore patterns
├── README.md            # Main project documentation
├── backend/             # Node.js + Express API
├── frontend/            # React + Vite frontend
├── infrastructure/      # Terraform IaC
├── scripts/             # AWS management scripts
├── openspec/            # Project specifications
└── docs/                # Additional documentation
```

### Backend Structure (`backend/`)
```
backend/
├── package.json         # Dependencies and scripts
├── prisma/
│   ├── schema.prisma   # DATABASE SCHEMA (all models here)
│   ├── seed.js         # Seed data
│   └── migrations/     # Database migrations
├── src/
│   ├── index.js        # Application entry point
│   ├── controllers/    # HTTP request handlers
│   │   ├── auth.controller.js          # FR-001, FR-002 (Login, Register)
│   │   ├── user.controller.js          # FR-003, FR-004 (Profile)
│   │   ├── service.controller.js       # FR-005 - FR-010 (Services)
│   │   ├── reservation.controller.js   # FR-011, FR-014 (Reservations)
│   │   ├── message.controller.js       # FR-015 (Messaging)
│   │   ├── review.controller.js        # FR-017 (Reviews)
│   │   ├── admin.controller.js         # FR-020 - FR-023 (Admin)
│   │   ├── webhook.controller.js       # FR-012 (Stripe webhooks)
│   │   └── health.controller.js        # Health check endpoint
│   ├── services/       # Business logic layer
│   │   ├── auth.service.js             # Authentication logic
│   │   ├── user.service.js             # User management
│   │   ├── service.service.js          # Service CRUD
│   │   ├── reservation.service.js      # Booking logic
│   │   ├── message.service.js          # Hot/Cold messaging
│   │   ├── review.service.js           # Review logic
│   │   ├── admin.service.js            # Admin operations
│   │   ├── webhook.service.js          # Webhook handling
│   │   ├── pricing.service.js          # FR-019 (Pricing calculations)
│   │   ├── stripe.service.js           # Stripe integration
│   │   ├── email.service.js            # AWS SES emails
│   │   ├── s3.service.js               # AWS S3 uploads
│   │   └── cloudwatch.service.js       # Custom metrics
│   ├── repositories/   # Data access layer
│   │   ├── user.repository.js          # User queries
│   │   ├── service.repository.js       # Service queries
│   │   ├── reservation.repository.js   # Reservation queries
│   │   ├── message.repository.js       # Message queries (cold storage)
│   │   └── review.repository.js        # Review queries
│   ├── middleware/     # Express middleware
│   │   ├── auth.js                     # JWT authentication
│   │   ├── validation.js               # Request validation
│   │   ├── errorHandler.js             # Global error handler
│   │   ├── notFoundHandler.js          # 404 handler
│   │   └── requestId.js                # X-Request-ID tracing
│   ├── validators/     # Joi schemas
│   │   ├── auth.validators.js          # Login/register validation
│   │   ├── user.validators.js          # Profile validation
│   │   ├── service.validators.js       # Service validation
│   │   ├── reservation.validators.js   # Booking validation
│   │   ├── message.validators.js       # Message validation
│   │   └── review.validators.js        # Review validation
│   ├── routes/         # API route definitions
│   │   ├── auth.routes.js              # /api/auth/*
│   │   ├── user.routes.js              # /api/users/*
│   │   ├── service.routes.js           # /api/services/*
│   │   ├── reservation.routes.js       # /api/reservations/*
│   │   ├── message.routes.js           # /api/messages/*
│   │   ├── review.routes.js            # /api/reviews/*
│   │   ├── admin.routes.js             # /api/admin/*
│   │   ├── webhook.routes.js           # /api/webhooks/*
│   │   └── health.routes.js            # /health
│   ├── config/         # Configuration files
│   │   ├── database.js                 # Prisma setup
│   │   └── redis.js                    # Redis setup
│   └── utils/          # Utility functions
│       ├── logger.js                   # Pino logger
│       ├── errors.js                   # Custom error classes
│       └── asyncHandler.js             # Async error wrapper
└── tests/              # Backend tests
    ├── setup.js        # Test configuration
    ├── unit/           # Unit tests
    ├── integration/    # Integration tests
    └── e2e/            # End-to-end tests
```

### Frontend Structure (`frontend/`)
```
frontend/
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS config
├── index.html          # HTML entry point
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Main app component with routes
│   ├── index.css       # Global styles
│   ├── pages/          # Page components
│   │   ├── HomePage.jsx                    # Landing page
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx              # FR-002 (Login)
│   │   │   ├── RegisterPage.jsx           # FR-001 (Register)
│   │   │   └── VerifyEmailPage.jsx        # Email verification
│   │   ├── services/
│   │   │   ├── ServicesPage.jsx           # FR-005 (Service list)
│   │   │   ├── ServiceDetailPage.jsx      # FR-007 (Service detail)
│   │   │   └── ServiceSearchPage.jsx      # FR-006 (Search)
│   │   ├── profile/
│   │   │   ├── ProfilePage.jsx            # FR-003 (Profile)
│   │   │   └── ContractorProfilePage.jsx  # FR-004 (Contractor)
│   │   ├── contractor/
│   │   │   ├── MyServicesPage.jsx         # Contractor services
│   │   │   ├── CreateServicePage.jsx      # FR-008 (Create)
│   │   │   └── EditServicePage.jsx        # FR-009 (Edit)
│   │   ├── reservations/
│   │   │   ├── MyReservationsPage.jsx     # User reservations
│   │   │   ├── ReservationDetailPage.jsx  # FR-014, FR-015 (Detail + Chat)
│   │   │   ├── BookServicePage.jsx        # FR-011 (Booking)
│   │   │   ├── BookingSuccessPage.jsx     # Success page
│   │   │   └── BookingCancelPage.jsx      # Cancel page
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx         # FR-023 (Dashboard)
│   │   │   ├── AdminUsers.jsx             # FR-021 (Users)
│   │   │   ├── AdminReviews.jsx           # FR-020 (Reviews)
│   │   │   └── AdminDisputes.jsx          # FR-022 (Disputes)
│   │   └── NotFoundPage.jsx               # 404 page
│   ├── components/     # Reusable components
│   │   └── layout/
│   │       ├── MainLayout.jsx             # Main app layout
│   │       ├── AuthLayout.jsx             # Auth pages layout
│   │       ├── Navbar.jsx                 # Navigation bar
│   │       └── Footer.jsx                 # Footer
│   ├── context/        # React Context providers
│   │   └── AuthContext.jsx                # Authentication state
│   ├── hooks/          # Custom React hooks
│   │   └── useAuth.js                     # Auth hook
│   ├── services/       # API client services
│   │   ├── api.js                         # Axios instance
│   │   ├── authService.js                 # Auth API calls
│   │   └── serviceService.js              # Service API calls
│   └── utils/          # Utility functions
└── tests/              # Frontend tests
    └── setup.js        # Test configuration
```

## Feature to File Mapping

### Sprint 1: Authentication & User Management

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-001: Registration** | `auth.controller.js:register`<br>`auth.service.js:register`<br>`user.repository.js:create` | `RegisterPage.jsx` |
| **FR-002: Login** | `auth.controller.js:login`<br>`auth.service.js:login` | `LoginPage.jsx` |
| **FR-003: Profile** | `user.controller.js:getProfile`<br>`user.service.js:updateProfile` | `ProfilePage.jsx` |
| **FR-004: Contractor Profile** | `user.controller.js:getContractorProfile`<br>`user.service.js:updateContractorProfile` | `ContractorProfilePage.jsx` |

### Sprint 2: Service Catalog & Search

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-005: Service List** | `service.controller.js:list`<br>`service.repository.js:list` | `ServicesPage.jsx` |
| **FR-006: Search** | `service.controller.js:search`<br>`service.repository.js:search` | `ServiceSearchPage.jsx` |
| **FR-007: Service Detail** | `service.controller.js:getById`<br>`service.repository.js:findById` | `ServiceDetailPage.jsx` |

### Sprint 3: Service Management

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-008: Create Service** | `service.controller.js:create`<br>`service.service.js:create` | `CreateServicePage.jsx` |
| **FR-009: Edit Service** | `service.controller.js:update`<br>`service.service.js:update` | `EditServicePage.jsx` |
| **FR-010: Schedule** | `service.controller.js:updateSchedule`<br>`service.repository.js:updateSchedule` | `EditServicePage.jsx` |

### Sprint 4: Reservations & Payments

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-011: Create Reservation** | `reservation.controller.js:create`<br>`reservation.service.js:create`<br>`stripe.service.js:createCheckoutSession` | `BookServicePage.jsx`<br>`BookingSuccessPage.jsx` |
| **FR-012: Webhooks** | `webhook.controller.js:handleStripe`<br>`webhook.service.js:handleStripeEvent` | N/A |

### Sprint 5: Status & Messaging

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-014: Status Updates** | `reservation.controller.js:markOnSite`<br>`reservation.service.js:updateStatus` | `ReservationDetailPage.jsx` |
| **FR-015: Messaging** | `message.controller.js:sendMessage`<br>`message.service.js` (hot/cold) | `ReservationDetailPage.jsx` |

### Sprint 6: Reviews & Payments

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-017: Reviews** | `review.controller.js:create`<br>`review.service.js:create` | `ReservationDetailPage.jsx` |
| **FR-018: Liquidation** | `stripe.service.js:transferToContractor` | N/A |
| **FR-019: Pricing** | `pricing.service.js:calculatePrices` | N/A |

### Sprint 7: Admin

| Feature | Backend | Frontend |
|---------|---------|----------|
| **FR-020: Review Moderation** | `admin.controller.js:removeReview` | `AdminReviews.jsx` |
| **FR-021: User Management** | `admin.controller.js:blockUser` | `AdminUsers.jsx` |
| **FR-022: Disputes** | `admin.controller.js:resolveDispute` | `AdminDisputes.jsx` |
| **FR-023: Dashboard** | `admin.controller.js:getDashboard` | `AdminDashboard.jsx` |

## Database Schema Quick Reference

**File:** `backend/prisma/schema.prisma`

### Main Tables
- `User` - All users (clients, contractors, admins)
- `ContractorProfile` - Extended contractor info
- `Service` - Services offered by contractors
- `ServicePhoto` - Service images
- `ServiceSchedule` - Availability schedule
- `Reservation` - Service bookings
- `Payment` - Payment records (anticipo, liquidación)
- `Message` - Chat messages (cold storage)
- `Review` - Service reviews
- `Dispute` - Reservation disputes
- `StripeEvent` - Webhook idempotency

## API Endpoints Quick Reference

### Authentication (`/api/auth`)
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/verify-email?token=` - Verify email

### Users (`/api/users`)
- `GET /users/me` - Get current user
- `PATCH /users/me` - Update profile
- `GET /users/me/contractor` - Get contractor profile
- `PATCH /users/me/contractor` - Update contractor profile

### Services (`/api/services`)
- `GET /services` - List services (with filters)
- `GET /services/search?q=` - Search services
- `GET /services/:id` - Get service detail
- `POST /services` - Create service (Contractor)
- `PATCH /services/:id` - Update service (Owner)
- `POST /services/:id/schedule` - Update schedule (Owner)

### Reservations (`/api/reservations`)
- `POST /reservations` - Create reservation
- `GET /reservations/:id` - Get reservation detail
- `PATCH /reservations/:id/mark-on-site` - Update status
- `PATCH /reservations/:id/mark-in-progress` - Update status
- `PATCH /reservations/:id/mark-completed` - Update status
- `POST /reservations/:id/dispute` - Open dispute

### Messages (`/api/messages`)
- `GET /messages/reservations/:id` - Get messages
- `POST /messages/reservations/:id` - Send message

### Reviews (`/api/reviews`)
- `POST /reviews` - Create review
- `GET /reviews/contractor/:id` - Get contractor reviews
- `GET /reviews/service/:id` - Get service reviews

### Admin (`/api/admin`)
- `GET /admin/dashboard` - Dashboard metrics
- `GET /admin/users` - List users
- `PATCH /admin/users/:id/block` - Block user
- `GET /admin/reviews` - List reviews
- `PATCH /admin/reviews/:id/remove` - Remove review
- `GET /admin/disputes` - List disputes
- `PATCH /admin/disputes/:id/resolve` - Resolve dispute

### Webhooks (`/api/webhooks`)
- `POST /webhooks/stripe` - Stripe webhook handler

### Health (`/health`)
- `GET /health` - Health check (for ALB)

## Common Development Tasks

### Add a new API endpoint
1. Create route in `backend/src/routes/[module].routes.js`
2. Create controller in `backend/src/controllers/[module].controller.js`
3. Add business logic in `backend/src/services/[module].service.js`
4. Add database queries in `backend/src/repositories/[module].repository.js`
5. Add validation in `backend/src/validators/[module].validators.js`

### Add a new React page
1. Create page in `frontend/src/pages/[category]/[PageName].jsx`
2. Add route in `frontend/src/App.jsx`
3. Create API service in `frontend/src/services/[module]Service.js`
4. Update navigation in `frontend/src/components/layout/Navbar.jsx` (if needed)

### Add a new database model
1. Update `backend/prisma/schema.prisma`
2. Run `npx prisma migrate dev --name [migration-name]`
3. Update seed file `backend/prisma/seed.js` (if needed)
4. Create repository in `backend/src/repositories/[model].repository.js`

### Deploy to AWS
1. Configure environment in `infrastructure/terraform/environments/[env].tfvars`
2. Run `terraform plan` and `terraform apply`
3. Use `scripts/aws_scaling.sh` to set up ALB/ASG
4. Use `scripts/aws_teardown.sh` to tear down (staging/dev only)

## Troubleshooting

### Can't find where X is implemented?
1. **API endpoint**: Check `backend/src/routes/` for the route definition
2. **Business logic**: Check `backend/src/services/` for the implementation
3. **Database query**: Check `backend/src/repositories/` for data access
4. **Frontend page**: Check `frontend/src/pages/` for the component
5. **Database model**: Check `backend/prisma/schema.prisma`

### Where are environment variables?
- Template: `.env.example` (root)
- Local: `.env` (create from template, not in git)
- Backend uses: `process.env.VARIABLE_NAME`
- Frontend uses: `import.meta.env.VITE_VARIABLE_NAME`

### Where is the database schema?
- **Single source of truth**: `backend/prisma/schema.prisma`
- This file defines ALL database tables and relationships

### Where are tests?
- Backend: `backend/tests/` (unit, integration, e2e)
- Frontend: `frontend/src/tests/`
- Run backend tests: `cd backend && npm test`
- Run frontend tests: `cd frontend && npm test`

## Key Conventions

1. **Naming**: camelCase for variables/functions, PascalCase for components/classes
2. **Architecture**: Controllers → Services → Repositories
3. **Error Handling**: Use custom error classes from `utils/errors.js`
4. **Authentication**: JWT tokens, stored in localStorage (frontend)
5. **Authorization**: Role-based (`CLIENT`, `CONTRACTOR`, `ADMIN`)
6. **Hot/Cold Storage**: Recent messages in Redis, all in PostgreSQL
7. **Pricing**: See `pricing.service.js` for calculation logic
8. **Tracing**: All requests have X-Request-ID header
