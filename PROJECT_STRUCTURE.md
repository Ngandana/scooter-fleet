# Project Structure Overview

This document provides a high-level overview of the Scooter Fleet Management Platform repository structure.

## Root Directory Files

```
.env.example              - Environment variables template
.gitignore              - Git ignore rules
docker-compose.yml      - Docker Compose configuration for all services
Dockerfile              - Main application Docker image
README.md               - Project overview and quick start
QUICK_START.md          - 5-minute setup guide
ARCHITECTURE.md         - System architecture and design
SECURITY.md             - Security policies and best practices
```

## Backend Directory (`/backend`)

```
backend/
├── src/
│   ├── index.js                 - Application entry point
│   ├── config/
│   │   ├── database.js          - PostgreSQL connection pool
│   │   ├── jwt.js               - JWT token generation/verification
│   │   └── constants.js         - Application constants
│   ├── middleware/
│   │   ├── auth.js              - JWT authentication & role checking
│   │   ├── errorHandler.js      - Global error handling
│   │   └── validation.js        - Input validation
│   ├── models/
│   │   ├── User.js              - User database model
│   │   ├── Scooter.js           - Scooter database model
│   │   ├── Service.js           - Service database model
│   │   └── Payment.js           - Payment database model
│   ├── routes/
│   │   ├── auth.js              - Authentication endpoints
│   │   ├── scooters.js          - Scooter management endpoints
│   │   ├── services.js          - Service request endpoints
│   │   ├── payments.js          - Payment processing endpoints
│   │   └── webhooks.js          - Twilio/PayFast webhooks
│   ├── controllers/
│   │   ├── authController.js    - Auth logic
│   │   ├── scooterController.js - Scooter operations
│   │   └── serviceController.js - Service operations
│   ├── services/
│   │   ├── paymentService.js    - Payment processing logic
│   │   ├── twilioService.js     - Twilio WhatsApp integration
│   │   ├── emailService.js      - Email notifications
│   │   └── fileUploadService.js - File upload handling
│   └── utils/
│       ├── helpers.js           - Utility functions
│       └── validators.js        - Validation helpers
├── migrations/
│   ├── 001_init.sql             - Initial schema
│   ├── 002_add_indices.sql      - Performance indices
│   └── run.js                   - Migration runner
├── tests/
│   ├── unit/                    - Unit tests
│   └── integration/             - Integration tests
├── .env.example                 - Environment template
├── package.json                 - Node dependencies
├── Dockerfile                   - Backend Docker image
└── README.md                    - Backend-specific docs
```

## Frontend Directory (`/frontend`)

```
frontend/
├── app/
│   ├── layout.js                - Root layout
│   ├── page.js                  - Home page
│   ├── auth/
│   │   ├── login/               - Login pages
│   │   ├── register/            - Registration pages
│   │   └── forgot-password/     - Password recovery
│   ├── dashboard/
│   │   ├── page.js              - Owner dashboard
│   │   ├── layout.js            - Dashboard layout
│   │   └── stats/               - Analytics pages
│   └── scooters/
│       ├── page.js              - Scooter listings
│       ├── [id]/                - Scooter details
│       └── new/                 - Add new scooter
├── components/
│   ├── layout/
│   │   ├── Header.jsx           - Navigation header
│   │   ├── Sidebar.jsx          - Navigation sidebar
│   │   └── Footer.jsx           - Footer
│   ├── dashboard/
│   │   ├── ScooterCard.jsx      - Scooter card component
│   │   ├── ServicesList.jsx     - Services list
│   │   └── PaymentTable.jsx     - Payment history
│   ├── forms/
│   │   ├── LoginForm.jsx        - Login form
│   │   ├── ScooterForm.jsx      - Add/edit scooter
│   │   └── ServiceForm.jsx      - Create service request
│   └── common/
│       ├── Button.jsx           - Button component
│       ├── Modal.jsx            - Modal dialog
│       └── Toast.jsx            - Notifications
├── lib/
│   ├── api.js                   - API client (Axios)
│   ├── auth.js                  - Authentication helpers
│   ├── socket.js                - Socket.io client
│   └── constants.js             - Constants
├── styles/
│   └── globals.css              - Global styles
├── public/
│   ├── images/                  - Static images
│   ├── icons/                   - Icon files
│   └── favicon.ico              - Site icon
├── .env.example                 - Environment template
├── next.config.js               - Next.js configuration
├── package.json                 - Dependencies
├── tailwind.config.js           - Tailwind CSS config
├── Dockerfile                   - Frontend Docker image
└── README.md                    - Frontend-specific docs
```

## Driver App Directory (`/driver-app`)

```
driver-app/
├── src/
│   ├── index.js                 - Entry point
│   ├── App.jsx                  - Main app component
│   ├── pages/
│   │   ├── Dashboard.jsx        - Driver dashboard
│   │   ├── ScooterDetails.jsx   - Scooter information
│   │   └── ServiceHistory.jsx   - Service history
│   ├── components/
│   │   ├── PINDisplay.jsx       - PIN generator/display
│   │   ├── ScooterCard.jsx      - Scooter card
│   │   └── ServiceButton.jsx    - Service action button
│   └── styles/
│       └── mobile.css           - Mobile-specific styles
├── public/
│   ├── index.html               - HTML template
│   ├── manifest.json            - PWA manifest
│   └── images/                  - Static images
├── package.json                 - Dependencies
└── README.md                    - Driver app docs
```

## Mechanic Bot Directory (`/mechanic-bot`)

```
mechanic-bot/
├── src/
│   ├── main.py                  - Entry point
│   ├── bot.py                   - Main bot logic
│   ├── handlers/
│   │   ├── message_handler.py   - Message handling
│   │   ├── quote_handler.py     - Quote submission
│   │   ├── photo_handler.py     - Photo upload
│   │   └── completion_handler.py - Service completion
│   ├── services/
│   │   ├── twilio_service.py    - Twilio integration
│   │   ├── api_service.py       - Backend API calls
│   │   └── state_manager.py     - Conversation state
│   └── utils/
│       ├── config.py            - Configuration
│       └── helpers.py           - Utility functions
├── requirements.txt             - Python dependencies
├── Dockerfile                   - Bot Docker image
├── .env.example                 - Environment template
└── README.md                    - Bot-specific docs
```

## Configuration Files

```
.gitignore                      - Git ignore rules
.env.example                    - Environment variables template
.github/
├── workflows/
│   ├── ci.yml                  - CI/CD pipeline
│   └── deploy.yml              - Deployment workflow
├── ISSUE_TEMPLATE/             - Issue templates
└── PULL_REQUEST_TEMPLATE.md    - PR template
docker-compose.yml              - Multi-container setup
Dockerfile                      - Docker image for backend
nginx.conf                      - Nginx configuration (optional)
```

## Documentation

```
docs/
├── API.md                       - API reference
├── DATABASE.md                  - Database schema docs
├── DEPLOYMENT.md                - Deployment guides
├── TROUBLESHOOTING.md           - Common issues & solutions
├── CONTRIBUTING.md              - Contribution guidelines
└── CHANGELOG.md                 - Version history
```

## Key Files by Purpose

### Authentication
- `backend/src/config/jwt.js`
- `backend/src/middleware/auth.js`
- `backend/src/routes/auth.js`
- `frontend/lib/auth.js`

### Database
- `backend/migrations/001_init.sql`
- `backend/src/config/database.js`
- `backend/src/models/*.js`

### Real-time Updates
- `backend/src/index.js` (Socket.io setup)
- `frontend/lib/socket.js` (Socket.io client)

### Payments
- `backend/src/services/paymentService.js`
- `backend/src/routes/payments.js`
- `backend/src/routes/webhooks.js`

### WhatsApp Bot
- `mechanic-bot/src/bot.py`
- `mechanic-bot/src/handlers/message_handler.py`
- `backend/src/services/twilioService.js`

### Styling
- `frontend/styles/globals.css`
- `frontend/tailwind.config.js`
- `driver-app/src/styles/mobile.css`

## Build & Deployment

```
docker-compose.yml              - Local development setup
Dockerfile.backend              - Backend image
Dockerfile.frontend             - Frontend image
mechanic-bot/Dockerfile         - Bot image
.github/workflows/ci.yml        - CI/CD automation
.github/workflows/deploy.yml    - Deployment automation
```

## Testing

```
backend/tests/
├── unit/                       - Unit tests
├── integration/                - Integration tests
├── fixtures/                   - Test data
└── setup.js                    - Test configuration

frontend/tests/
├── unit/                       - Component tests
├── e2e/                        - End-to-end tests
└── setup.js                    - Test configuration
```

---

## File Size Reference

| Directory | Purpose | Typical Size |
|-----------|---------|-------------|
| backend | Node.js API | ~50-100 files |
| frontend | Next.js app | ~80-120 files |
| driver-app | React app | ~30-50 files |
| mechanic-bot | Python bot | ~20-30 files |
| docs | Documentation | ~15-20 files |
| Total | Complete project | ~200-400 files |

---

For more information, see individual README files in each directory.
