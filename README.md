# StampPDF - Professional Stamp Creation & PDF Editing Service

A comprehensive web application for creating custom stamps and editing PDF documents, similar to MyStampReady. Built with modern technologies and designed for business professionals.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Docker & Docker Compose (optional)

### Development Setup

#### Option 1: Using Docker (Recommended)
```bash
# Clone the repository
cd stamp-pdf-service

# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# Database Admin: http://localhost:5050 (admin@stamppdf.com / admin123)
```

#### Option 2: Manual Setup

**Backend Setup:**
```bash
cd server
npm install
cp .env.example .env  # Configure environment variables
npm run dev
```

**Frontend Setup:**
```bash
cd client
npm install
npm start
```

## 📋 Features

### 🎨 Stamp Creator
- **Canvas-based Design**: Interactive stamp creation with drag-and-drop
- **Text Customization**: Multiple fonts, sizes, colors, and positioning
- **Shape Tools**: Circles, rectangles, custom shapes
- **Image Integration**: Upload and position images
- **Real-time Preview**: Live stamp preview with zoom controls
- **Export Options**: PNG, SVG, PDF formats

### 📄 PDF Editor
- **Document Upload**: Drag-and-drop PDF upload with validation
- **Stamp Application**: Apply custom stamps to any position
- **Text Annotations**: Add text overlays with custom fonts
- **Drawing Tools**: Freehand drawing and shapes
- **Document Operations**: Split, merge, reorder pages
- **Batch Processing**: Handle multiple documents

### 🖼️ Template Gallery
- **Pre-built Templates**: Professional stamp templates
- **Category Organization**: Business, Legal, Personal categories
- **Search & Filter**: Advanced search and filtering
- **User Templates**: Save and share custom designs
- **Rating System**: Community-driven quality ratings

### 👤 User Management
- **Authentication**: Secure login/registration
- **User Dashboard**: Activity tracking and statistics
- **Subscription Plans**: Freemium model with paid upgrades
- **Profile Management**: Customizable user preferences
- **Usage Analytics**: Detailed usage statistics

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 18 + TypeScript + Material-UI
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **File Storage**: AWS S3
- **Authentication**: JWT with refresh tokens
- **PDF Processing**: PDF-lib
- **Canvas**: Fabric.js for stamp design

### System Components
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │    │  Express API    │    │   PostgreSQL    │
│                 │◄──►│                 │◄──►│                 │
│ • Stamp Creator │    │ • Auth Service  │    │ • Users         │
│ • PDF Editor    │    │ • Stamp Service │    │ • Stamps        │
│ • Template Gallery│  │ • PDF Service   │    │ • Documents     │
│ • User Dashboard │   │ • File Upload   │    │ • Templates     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 ▼
                    ┌─────────────────┐
                    │     AWS S3      │
                    │                 │
                    │ • Stamp Images  │
                    │ • PDF Files     │
                    │ • User Assets   │
                    └─────────────────┘
```

## 📁 Project Structure

```
stamp-pdf-service/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── theme.ts         # Material-UI theme
│   │   ├── App.tsx          # Main app component
│   │   └── index.tsx        # App entry point
│   ├── public/              # Static assets
│   ├── Dockerfile           # Frontend container
│   └── nginx.conf           # Nginx config
├── server/                   # Express backend
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── index.ts         # Server entry point
│   │   └── types/           # TypeScript types
│   ├── Dockerfile           # Backend container
│   ├── healthcheck.js       # Health check script
│   └── .env.example         # Environment variables
├── docker-compose.yml       # Docker orchestration
├── package.json            # Root package config
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/stamp_pdf_db"

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# AWS S3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_S3_BUCKET=your-bucket-name

# Email (SendGrid)
SENDGRID_API_KEY=your-sendgrid-key

# Payments (Stripe)
STRIPE_SECRET_KEY=your-stripe-key
```

## 🚀 Deployment

### Production Deployment

1. **Build and push Docker images:**
```bash
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml push
```

2. **Deploy to cloud:**
```bash
# AWS ECS, Google Cloud Run, or similar
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Setup

1. **Database**: Set up PostgreSQL instance
2. **File Storage**: Configure AWS S3 bucket
3. **Email Service**: Set up SendGrid account
4. **Payments**: Configure Stripe account
5. **Domain**: Point domain to deployment

## 🧪 Testing

```bash
# Backend tests
cd server && npm test

# Frontend tests
cd client && npm test

# End-to-end tests
npm run test:e2e
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Stamp Endpoints
- `GET /api/stamps` - List user stamps
- `POST /api/stamps` - Create new stamp
- `PUT /api/stamps/:id` - Update stamp
- `DELETE /api/stamps/:id` - Delete stamp

### PDF Endpoints
- `POST /api/pdf/upload` - Upload PDF
- `POST /api/pdf/:id/stamp` - Apply stamp to PDF
- `GET /api/pdf/:id/download` - Download processed PDF

### Template Endpoints
- `GET /api/templates` - List templates
- `POST /api/templates/:id/use` - Use template

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: Use GitHub Issues
- **Discussions**: GitHub Discussions
- **Email**: support@stamppdf.com

## 🎯 Roadmap

### Phase 1 (Current): MVP
- ✅ Basic stamp creation
- ✅ PDF upload and viewing
- ✅ User authentication
- ✅ Template gallery
- ✅ Docker deployment

### Phase 2: Advanced Features
- 🔄 Real-time collaboration
- 🔄 Mobile app (React Native)
- 🔄 Advanced PDF editing
- 🔄 Team workspaces
- 🔄 API integrations

### Phase 3: Enterprise
- 📋 Audit logging
- 📋 SSO integration
- 📋 Advanced security
- 📋 Custom branding
- 📋 Enterprise support

---

**Built with ❤️ for professionals who need reliable stamp and PDF solutions.**