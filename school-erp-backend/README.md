# School ERP / Admissions CRM - Backend API

Production-ready SaaS multi-tenant backend for School Admissions CRM/ERP system built with Node.js, Express, PostgreSQL, and Sequelize.

## Features

- **Multi-Tenant SaaS Architecture**: Complete tenant isolation with schools as tenants
- **Role-Based Access Control (RBAC)**: 6 predefined roles (Super Admin, School Admin, Counselor, Front Desk, Marketing, Finance)
- **Comprehensive Authentication**: JWT-based auth with refresh tokens, password reset
- **Lead Management**: Complete CRUD with status pipeline (New → Contacted → ... → Enrolled)
- **Applications**: Full application workflow with document uploads, payment tracking, interviews
- **Communication Logging**: Email, SMS, Call, WhatsApp, In-person tracking
- **Task Management**: Task assignment, reminders, follow-ups
- **Advanced Reporting**: Lead ROI, conversion funnels, counselor performance, revenue analytics
- **Dashboard Analytics**: Real-time stats, enrollment trends, status distribution
- **File Uploads**: Multer integration for document/image uploads
- **Soft Deletes**: All entities support soft deletes via paranoid mode
- **Audit Logging**: Track all user actions
- **Rate Limiting**: API rate limiting middleware
- **Security**: Helmet.js, CORS, input validation, error handling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Validation**: express-validator
- **Rate Limiting**: express-rate-limit
- **Security**: Helmet.js, CORS

## Project Structure

```
school-erp-backend/
├── config/
│   └── db.js                 # Database configuration
├── models/                   # Sequelize models (17+ models)
│   ├── Tenant.js
│   ├── School.js
│   ├── Branch.js
│   ├── User.js
│   ├── Role.js
│   ├── Permission.js
│   ├── Lead.js
│   ├── LeadTag.js
│   ├── Activity.js
│   ├── Application.js
│   ├── Document.js
│   ├── Task.js
│   ├── CommunicationLog.js
│   ├── DashboardSnapshot.js
│   ├── Settings.js
│   ├── NotificationTemplate.js
│   ├── AuditLog.js
│   └── index.js              # Model associations
├── controllers/              # Request handlers
│   ├── authController.js
│   ├── leadController.js
│   ├── dashboardController.js
│   └── modulesController.js
├── services/                 # Business logic
│   ├── authService.js
│   ├── leadService.js
│   ├── dashboardService.js
│   ├── applicationService.js
│   ├── taskService.js
│   ├── communicationService.js
│   ├── settingsService.js
│   └── reportService.js
├── routes/                   # API routes
│   ├── authRoutes.js
│   ├── leadRoutes.js
│   ├── dashboardRoutes.js
│   └── modulesRoutes.js
├── middleware/               # Custom middleware
│   ├── authMiddleware.js
│   ├── tenantMiddleware.js
│   ├── rbacMiddleware.js
│   ├── errorMiddleware.js
│   ├── rateLimitMiddleware.js
│   └── uploadMiddleware.js
├── validators/               # Input validation
│   ├── authValidator.js
│   └── modulesValidator.js
├── utils/                    # Utility functions
│   ├── tokenUtils.js
│   ├── responseHandler.js
│   └── helperFunctions.js
├── seeders/                  # Database seeders
│   └── index.js
├── uploads/                  # File upload directory
├── app.js                    # Express app setup
├── server.js                 # Server entry point
├── package.json
├── .env.example
└── README.md
```

## Database Models

### Core Models
- **Tenant**: SaaS school organization
- **School**: School entity within tenant
- **Branch**: Campus/branch of school
- **User**: System users with roles
- **Role**: User roles definition
- **Permission**: Granular permissions

### Domain Models
- **Lead**: Student inquiry/prospect
- **LeadTag**: Tags for leads
- **Activity**: Lead interaction history
- **Application**: Student application form
- **Document**: Application documents
- **Task**: Follow-up tasks
- **CommunicationLog**: Email/Call/SMS logs
- **DashboardSnapshot**: Analytics snapshots
- **Settings**: Configuration settings
- **NotificationTemplate**: Email/SMS templates
- **AuditLog**: User action audit trail

## Installation & Setup

### 1. Prerequisites
- Node.js v14+
- PostgreSQL 12+
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup
Create PostgreSQL database:
```sql
CREATE DATABASE school_erp;
```

### 4. Environment Configuration
Copy `.env.example` to `.env` and update:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
DATABASE_URL=postgres://user:password@localhost:5432/school_erp
JWT_SECRET=your_super_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
```

### 5. Run Seeders
```bash
npm run seed
```

This creates:
- 1 Tenant (Demo School)
- 1 School
- 2 Branches
- Admin user (admin@demoschool.com / Admin@123)
- 3 Counselor users
- 20 Sample leads
- 10 Sample activities

### 6. Start Server
```bash
# Development
npm run dev

# Production
npm start
```

Server runs on `http://localhost:3000`

## API Endpoints

### Authentication
```
POST   /api/auth/register-school      # Register new school
POST   /api/auth/login                # Login
POST   /api/auth/refresh-token        # Refresh JWT
GET    /api/auth/me                   # Get current user
POST   /api/auth/logout               # Logout
POST   /api/auth/forgot-password      # Forgot password
POST   /api/auth/reset-password       # Reset password
```

### Dashboard
```
GET    /api/dashboard/stats            # Dashboard statistics
GET    /api/dashboard/today-overview   # Today's overview
GET    /api/dashboard/enrollment-trend # Enrollment trend
GET    /api/dashboard/status-distribution
GET    /api/dashboard/inquiries-by-grade
GET    /api/dashboard/recent-activities
GET    /api/dashboard/counselor-performance
```

### Leads
```
POST   /api/leads                      # Create lead
GET    /api/leads                      # Get all leads
GET    /api/leads/:id                  # Get lead by ID
PUT    /api/leads/:id                  # Update lead
DELETE /api/leads/:id                  # Delete lead
GET    /api/leads/status/:status       # Get leads by status
GET    /api/leads/funnel/conversion    # Get conversion funnel
```

### Applications
```
POST   /api/applications               # Create application
GET    /api/applications               # Get all applications
GET    /api/applications/:id           # Get application by ID
PUT    /api/applications/:id           # Update application
DELETE /api/applications/:id           # Delete application
```

### Tasks
```
POST   /api/tasks                      # Create task
GET    /api/tasks                      # Get all tasks
GET    /api/tasks/:id                  # Get task by ID
PUT    /api/tasks/:id                  # Update task
POST   /api/tasks/:id/complete         # Complete task
DELETE /api/tasks/:id                  # Delete task
```

### Communication
```
POST   /api/communication/log          # Log communication
GET    /api/communication/history/:leadId  # Get lead history
GET    /api/communication/all          # Get all communications
```

### Settings
```
GET    /api/settings/:key              # Get setting
GET    /api/settings                   # Get all settings
POST   /api/settings                   # Save setting
```

### Reports
```
GET    /api/reports/lead-source-roi    # Lead source ROI
GET    /api/reports/conversion-funnel  # Conversion funnel
GET    /api/reports/counselor-performance
GET    /api/reports/branch-comparison
GET    /api/reports/monthly-revenue
```

## Request/Response Format

### Success Response
```json
{
    "success": true,
    "message": "Operation successful",
    "data": { }
}
```

### Error Response
```json
{
    "success": false,
    "message": "Error message",
    "error": "Detailed error"
}
```

## Roles & Permissions

| Role | Permissions |
|------|---|
| Super Admin | Full access to all tenants |
| School Admin | Full access to school data |
| Counselor | Manage leads, tasks, communications |
| Front Desk | Create leads, manage enquiries |
| Marketing | View reports, manage campaigns |
| Finance | View payments, financial reports |

## Authentication

All protected endpoints require JWT token in Authorization header:

```bash
Authorization: Bearer <token>
```

Tokens expire in 24 hours. Use refresh token endpoint to get new token:

```bash
POST /api/auth/refresh-token
{
    "refreshToken": "..."
}
```

## File Uploads

Upload documents to `/uploads`:
- Supported formats: PDF, JPG, PNG, DOCX
- Max size: 10MB per file
- Multiple files support

```bash
POST /api/applications/1/documents
Content-Type: multipart/form-data

document: <file>
documentType: transfer_certificate
```

## Pagination

Paginated endpoints accept:
```
?page=1&limit=10
```

Response includes:
```json
{
    "data": [...],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 50,
        "pages": 5
    }
}
```

## Error Codes

| Code | Message |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

## Testing

Use Postman or curl:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@demoschool.com","password":"Admin@123"}'

# Get leads
curl -X GET http://localhost:3000/api/leads \
  -H "Authorization: Bearer <token>"
```

## Deployment

### Production Checklist
- [ ] Create `.env` with production values
- [ ] Set `NODE_ENV=production`
- [ ] Update database credentials
- [ ] Configure JWT secrets
- [ ] Set up CORS origins
- [ ] Enable HTTPS
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Database backups

### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## Security Best Practices

- ✅ JWT authentication
- ✅ Password hashing (bcryptjs)
- ✅ Rate limiting
- ✅ Helmet.js security headers
- ✅ Input validation
- ✅ SQL injection prevention (Sequelize ORM)
- ✅ CORS configuration
- ✅ Tenant isolation
- ✅ Audit logging
- ✅ Soft deletes for data recovery

## Support & Documentation

For detailed API documentation, see:
- [API_REFERENCE.md](./API_REFERENCE.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [AUTHENTICATION_GUIDE.md](./AUTHENTICATION_GUIDE.md)

## License

ISC

## Author

Your Name

## Contributing

Contributions welcome! Please follow code style and add tests for new features.
