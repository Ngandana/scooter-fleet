"""
Scooter Fleet Management Platform
Complete Implementation Guide & Architecture
"""

# ============================================================================
# PROJECT OVERVIEW
# ============================================================================

The Scooter Fleet Management Platform is an integrated solution for South
African scooter owners to manage delivery fleets with:

1. **Owner Dashboard** - Real-time web interface for fleet management
2. **Driver App** - Mobile-optimized interface for drivers
3. **Mechanic WhatsApp Bot** - Twilio-powered conversational bot
4. **Payment System** - PayFast/Stripe integration
5. **Real-time Updates** - Socket.io for live status

# ============================================================================
# TECH STACK
# ============================================================================

BACKEND:
- Node.js + Express.js
- PostgreSQL
- Socket.io (real-time)
- JWT authentication
- Twilio SDK

FRONTEND:
- Next.js 14+
- React 18+
- Tailwind CSS
- Socket.io client
- Axios HTTP client

DRIVER APP:
- React (mobile-web)
- Responsive design
- QR code generation (qrcode.react)

MECHANIC BOT:
- Python 3.9+
- Twilio WhatsApp API
- Flask/FastAPI (optional)

DATABASE:
- PostgreSQL 12+
- UUID for all IDs
- JSON for metadata

# ============================================================================
# CORE FEATURES
# ============================================================================

1. USER MANAGEMENT
   - Role-based access (Owner, Driver, Mechanic)
   - JWT authentication
   - Secure password hashing (bcryptjs)

2. SCOOTER MANAGEMENT
   - List and register scooters
   - Track scooter status (available, assigned, in_service)
   - Assign scooters to drivers
   - Track scooter history

3. SERVICE SCHEDULING
   - Create service requests
   - Mechanic assignment
   - Quote submission via WhatsApp
   - Service completion with photo proof
   - Multi-party confirmation (driver, mechanic, owner)

4. PAYMENT PROCESSING
   - Calculate service costs
   - Process payments via PayFast
   - Payment tracking and receipts
   - Support for offline deposits

5. REAL-TIME UPDATES
   - Service status changes broadcast via Socket.io
   - Photo upload notifications
   - Payment status updates
   - Quote notifications

# ============================================================================
# DATABASE SCHEMA
# ============================================================================

USERS TABLE
├── id (UUID) - Primary key
├── email (VARCHAR, UNIQUE)
├── phone (VARCHAR)
├── password_hash (VARCHAR)
├── role (ENUM: owner, driver, mechanic)
├── business_name (VARCHAR) - For owners
└── created_at, updated_at (TIMESTAMP)

SCOOTERS TABLE
├── id (UUID)
├── owner_id (UUID) - Foreign key to users
├── model (VARCHAR) - e.g., "Xiaomi Pro 3"
├── cost (DECIMAL) - Daily rental cost
├── license_plate (VARCHAR)
├── color (VARCHAR)
├── status (ENUM: available, assigned, in_service, maintenance)
└── created_at, updated_at (TIMESTAMP)

ASSIGNMENTS TABLE
├── id (UUID)
├── scooter_id (UUID)
├── driver_id (UUID)
├── start_date (TIMESTAMP)
├── end_date (TIMESTAMP)
├── status (VARCHAR) - active, completed
└── created_at (TIMESTAMP)

SERVICES TABLE
├── id (UUID)
├── scooter_id (UUID)
├── driver_id (UUID) - Who initiated
├── mechanic_id (UUID) - Who performs
├── service_type (VARCHAR) - "maintenance", "repair", etc.
├── quote (DECIMAL)
├── cost (DECIMAL) - Final cost
├── status (ENUM: pending, quoted, approved, in_progress, completed)
└── created_at, updated_at (TIMESTAMP)

PHOTOS TABLE
├── id (UUID)
├── service_id (UUID)
├── url (TEXT) - S3/storage URL
├── uploaded_by (ENUM: driver, mechanic)
└── created_at (TIMESTAMP)

PAYMENTS TABLE
├── id (UUID)
├── service_id (UUID)
├── amount (DECIMAL)
├── status (ENUM: pending, completed, failed)
├── payment_method (VARCHAR) - payfast, stripe, cash
├── transaction_id (VARCHAR)
└── created_at, updated_at (TIMESTAMP)

SERVICE_CONFIRMATIONS TABLE
├── id (UUID)
├── service_id (UUID)
├── confirmed_by (UUID) - User ID
├── role (VARCHAR) - driver, mechanic, owner
└── confirmed_at (TIMESTAMP)

# ============================================================================
# API ENDPOINTS
# ============================================================================

AUTHENTICATION
POST   /api/auth/register         - Register new user
POST   /api/auth/login            - User login
GET    /api/auth/me               - Get current user

SCOOTERS
POST   /api/scooters              - Create new scooter (owner)
GET    /api/scooters              - List owner's scooters
GET    /api/scooters/:id          - Get scooter details
PATCH  /api/scooters/:id          - Update scooter status
POST   /api/scooters/:id/assign   - Assign to driver

SERVICES
POST   /api/services              - Create service request
GET    /api/services/:id          - Get service details
PATCH  /api/services/:id/status   - Update service status
POST   /api/services/:id/assign-mechanic - Assign mechanic
POST   /api/services/:id/photos   - Upload service photos
POST   /api/services/quote        - Submit mechanic quote

PAYMENTS
POST   /api/payments              - Create payment
PATCH  /api/payments/:id/status   - Update payment status
GET    /api/payments/:serviceId   - Get service payments

# ============================================================================
# REAL-TIME EVENTS (Socket.io)
# ============================================================================

EMIT EVENTS:
- service_created     - New service request created
- service_updated     - Service status changed
- photo_uploaded      - Photo added to service
- mechanic_assigned   - Mechanic assigned to service
- payment_status      - Payment status changed
- mechanic_quote      - Mechanic submitted a quote

LISTEN EVENTS:
- service_update      - Client listens for service updates
- payment_status      - Client listens for payment updates

# ============================================================================
# DEPLOYMENT GUIDE
# ============================================================================

USING DOCKER:
1. Create .env file with all required credentials
2. Run: docker-compose up
3. Access:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001
   - Database: localhost:5432

MANUAL DEPLOYMENT:
1. Install Node.js 16+, PostgreSQL 12+
2. Backend:
   - npm install
   - Create .env with DATABASE_URL, JWT_SECRET, etc.
   - npm run migrate
   - npm run dev
3. Frontend:
   - npm install
   - npm run dev (or npm run build for production)
4. Mechanic Bot:
   - pip install -r requirements.txt
   - python mechanic_bot.py (or deploy to AWS Lambda)

# ============================================================================
# SECURITY CONSIDERATIONS
# ============================================================================

1. JWT TOKENS
   - Access token expires in 7 days
   - Refresh token expires in 30 days
   - Store tokens securely (httpOnly cookies)

2. PASSWORDS
   - Hashed with bcryptjs (10 salt rounds)
   - Minimum 8 characters required

3. TWILIO
   - Store credentials in environment variables
   - Use separate WhatsApp number for testing

4. PAYFAST/STRIPE
   - Use test credentials in development
   - Implement webhook verification
   - Store keys securely

5. DATABASE
   - Use SSL in production
   - Implement connection pooling
   - Regular backups

6. FILE UPLOADS
   - Validate file types (JPEG, PNG only)
   - Limit file size (max 10MB)
   - Store in S3 or secure storage

# ============================================================================
# ENVIRONMENT VARIABLES
# ============================================================================

# Database
DATABASE_URL=postgresql://user:pass@host:5432/scooter_fleet

# JWT
JWT_SECRET=your-super-secret-key-change-this

# Twilio WhatsApp
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

# PayFast (South Africa)
PAYFAST_MERCHANT_ID=merchant_id
PAYFAST_MERCHANT_KEY=merchant_key
PAYFAST_PASSPHRASE=passphrase

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_live_...

# AWS S3 (For photos)
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your_bucket_name

# Server
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com

# ============================================================================
# GETTING STARTED
# ============================================================================

1. Setup PostgreSQL database
2. Clone repository
3. Install dependencies: npm install (backend + frontend)
4. Copy .env.example to .env
5. Run migrations: npm run migrate
6. Start backend: npm run dev
7. Start frontend: npm run dev
8. Access at http://localhost:3000

# ============================================================================
# TWILIO WHATSAPP BOT FLOW
# ============================================================================

MECHANIC CONVERSATION FLOW:

1. Greeting
   Bot: "Hello! I'm your scooter service bot"

2. Menu
   - Option 1: View pending service requests
   - Option 2: Submit a quote
   - Option 3: Upload service photos
   - Option 4: Mark job complete

3. Service Selection
   Bot shows list of pending services with scooter details

4. Quote Submission
   Mechanic: "150"
   Bot: "Quote saved! R150 submitted to owner"

5. Photo Upload
   Mechanic: [sends photo]
   Bot: "Photo received! Send more or reply DONE"

6. Completion
   Mechanic: "DONE"
   Bot: "Service marked complete! Awaiting owner approval"

7. Payment Release
   Owner reviews → clicks "Release Payment"
   → Mechanic receives notification

# ============================================================================
# TESTING GUIDE
# ============================================================================

BACKEND TESTING:
1. Unit tests: jest
2. API tests: Postman collection included
3. Load testing: Artillery

FRONTEND TESTING:
1. Component tests: React Testing Library
2. E2E tests: Cypress
3. Visual tests: Percy

TWILIO BOT TESTING:
1. Use Twilio Sandbox (WhatsApp)
2. Test all conversation flows
3. Verify media uploads

# ============================================================================
# TROUBLESHOOTING
# ============================================================================

Issue: Database connection failed
Solution: Check DATABASE_URL, ensure PostgreSQL is running

Issue: WhatsApp bot not responding
Solution: Verify Twilio credentials, check webhook URL

Issue: Socket.io connection fails
Solution: Ensure CORS is configured, check firewall

Issue: File uploads fail
Solution: Verify S3 credentials, check file size limits

# ============================================================================
# SUPPORT & DOCUMENTATION
# ============================================================================

GitHub: https://github.com/your-repo
Docs: https://docs.yourdomain.com
API Docs: Swagger/OpenAPI at /api/docs
Support: support@yourdomain.com

# ============================================================================
"""
