# 🛴 Scooter Fleet Management Platform

A complete platform for South African scooter owners to manage delivery fleets with real-time tracking, payment processing, maintenance verification, and WhatsApp integration.

## 🎯 Features

### ✅ Owner Dashboard
- **Real-time Fleet Management** - Watch live updates as services happen
- **Scooter Inventory** - Add, track, and manage scooters
- **Service Approvals** - Review quotes, approve work, authorize payments
- **Payment Processing** - Full PayFast/Stripe integration for South Africa
- **Driver Management** - Assign scooters to drivers
- **Analytics & Reporting** - Track revenue, maintenance history, driver performance

### ✅ Driver App
- **Mobile-Friendly Interface** - Optimized for on-the-go use
- **PIN Generation** - Large, readable PINs for mechanic verification
- **Service Initiation** - Start maintenance requests with one tap
- **QR Code Support** - PIN as QR code for quick scanning
- **Location Tracking** - Share location with owner and mechanic

### ✅ Mechanic WhatsApp Bot
- **No App Download Required** - Works through WhatsApp (Twilio integration)
- **Conversational Interface** - Simple menu-based system
- **Quote Submission** - Provide quotes directly via chat
- **Photo Upload** - Send proof of work via images
- **Service Tracking** - Get notified of approvals and payment status

### ✅ Payment System
- **South Africa Optimized** - PayFast primary, Stripe fallback
- **Offline Payment Support** - Track manual deposits
- **Automatic Calculation** - Service costs calculated automatically
- **Payment History** - Complete audit trail
- **Multi-currency** - ZAR with international support

### ✅ Real-time Updates
- **Socket.io Integration** - Instant notifications
- **Live Status** - See changes as they happen
- **Photo Notifications** - Get alerted when photos are uploaded
- **Payment Confirmations** - Real-time payment status

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (Port 3000)                  │
├────────────────────────────────────────────────────────┤
│  Next.js + React + Tailwind CSS                        │
│  ├── Owner Dashboard (React)                           │
│  ├── Driver App (Mobile Web)                           │
│  └── Admin Panel                                       │
├────────────────────────────────────────────────────────┤
│              Socket.io (Real-time events)              │
└─────────────────────────────────────────────────────────┘
                           │
                           │ HTTP/WebSocket
                           ↓
┌─────────────────────────────────────────────────────────┐
│                    BACKEND (Port 3001)                   │
├────────────────────────────────────────────────────────┤
│  Express.js + Node.js                                  │
│  ├── API Routes (auth, scooters, services, payments)   │
│  ├── Socket.io Server (real-time)                      │
│  ├── Twilio Integration (WhatsApp)                     │
│  ├── PayFast Integration (Payments)                    │
│  └── File Upload Handler                              │
├────────────────────────────────────────────────────────┤
│                   JWT Auth (Middleware)                │
└─────────────────────────────────────────────────────────┘
                           │
                           │ TCP
                           ↓
┌─────────────────────────────────────────────────────────┐
│               DATABASE (Port 5432)                       │
├────────────────────────────────────────────────────────┤
│  PostgreSQL 15                                         │
│  ├── users, scooters, services, payments, photos      │
│  ├── assignments, confirmations                       │
│  └── Indexes for performance                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│         MECHANIC BOT (Serverless/Separate)              │
├────────────────────────────────────────────────────────┤
│  Python + Twilio WhatsApp API                          │
│  ├── Incoming message handler                         │
│  ├── Quote submission                                 │
│  ├── Photo uploads                                    │
│  └── Service completion                              │
└─────────────────────────────────────────────────────────┘
```

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14+, React 18+, Tailwind CSS, Socket.io |
| Backend | Node.js, Express.js, PostgreSQL |
| Real-time | Socket.io for live updates |
| Auth | JWT + Refresh tokens |
| Payments | PayFast + Stripe |
| WhatsApp Bot | Python + Twilio API |
| Storage | AWS S3 (optional) or local |
| Deployment | Docker + Docker Compose |

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ or 18+
- PostgreSQL 12+
- Docker & Docker Compose (optional, recommended)
- Twilio account (for WhatsApp bot)
- PayFast merchant account (for payments)

### Option 1: Using Docker (Recommended)

```bash
# Clone repository
git clone https://github.com/yourusername/scooter-fleet.git
cd scooter-fleet

# Create .env file
cp .env.example .env
# Edit .env and add your credentials

# Start all services
docker-compose up --build

# Run migrations (first time only)
docker-compose exec backend npm run migrate
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database: localhost:5432

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials

# Create PostgreSQL database
createdb scooter_fleet

# Run migrations
npm run migrate

# Start development server
npm run dev
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### Mechanic Bot Setup
```bash
cd mechanic-bot
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
python mechanic_bot.py
```

## 📋 Configuration

### Environment Variables

Create `.env` file in backend directory:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/scooter_fleet

# JWT
JWT_SECRET=your-super-secret-key-minimum-32-chars

# Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Twilio WhatsApp
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

# PayFast (South Africa)
PAYFAST_MERCHANT_ID=10000100
PAYFAST_MERCHANT_KEY=merchant_key_here
PAYFAST_PASSPHRASE=passphrase_here

# Stripe (Optional fallback)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...

# AWS S3 (For file uploads)
AWS_REGION=eu-west-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your_bucket_name
```

## 🗄️ Database Schema

### Users
- id, email, phone, password_hash, role, business_name, created_at, updated_at

### Scooters
- id, owner_id, model, cost, license_plate, color, status, created_at, updated_at

### Services
- id, scooter_id, driver_id, mechanic_id, service_type, quote, cost, status, created_at, updated_at

### Payments
- id, service_id, amount, status, payment_method, transaction_id, created_at, updated_at

### Additional tables: assignments, photos, service_confirmations

See `ARCHITECTURE.md` for complete schema details.

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register user
POST   /api/auth/login         - Login
GET    /api/auth/me            - Get current user
```

### Scooters
```
POST   /api/scooters           - Create scooter
GET    /api/scooters           - List scooters
GET    /api/scooters/:id       - Get scooter
PATCH  /api/scooters/:id       - Update scooter
POST   /api/scooters/:id/assign - Assign to driver
```

### Services
```
POST   /api/services           - Create service
GET    /api/services/:id       - Get service
PATCH  /api/services/:id/status - Update status
POST   /api/services/:id/assign-mechanic - Assign mechanic
POST   /api/services/:id/photos - Upload photos
```

### Payments
```
POST   /api/payments           - Create payment
PATCH  /api/payments/:id/status - Update status
GET    /api/payments/:serviceId - Get payments
```

Full API documentation available at http://localhost:3001/api/docs

## 🔐 Security

- ✅ JWT authentication with httpOnly cookies
- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ CORS protection
- ✅ Rate limiting on API endpoints
- ✅ Input validation and sanitization
- ✅ HTTPS ready
- ✅ Environment variables for sensitive data
- ✅ SQL injection protection via parameterized queries

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd ../frontend
npm test

# Integration tests
npm run test:e2e
```

## 📱 WhatsApp Bot Usage

1. **Get Started**
   - Save Twilio WhatsApp number to contacts
   - Send "Hi" or any message

2. **Menu Options**
   ```
   1 - View pending service requests
   2 - Submit a quote
   3 - Upload service photos
   4 - Mark job complete
   ```

3. **Submit Quote**
   ```
   Driver creates service → Bot sends details → Mechanic replies "2"
   → Bot: "What's the quote?" → Mechanic: "150"
   → Quote submitted to owner
   ```

4. **Upload Photos**
   ```
   Reply "3" → Send photos → Bot: "Photo received!"
   ```

5. **Complete Service**
   ```
   Reply "4" → Confirm "YES" → Service marked complete
   → Owner receives notification for approval
   ```

## 💳 Payment Flow

```
Driver initiates service
    ↓
Mechanic provides quote → Owner approves
    ↓
Service completed with photos
    ↓
All parties confirm completion
    ↓
Payment calculated: 
  - Service cost (mechanic quoted)
  - Service fee (optional platform fee)
    ↓
Owner clicks "Release Payment"
    ↓
PayFast processes payment
    ↓
Mechanic receives notification of payment
    ↓
Transaction recorded in history
```

## 📊 Real-time Events (Socket.io)

```javascript
// Listen for updates
socket.on('service_updated', (service) => {
  console.log('Service status:', service.status);
});

socket.on('photo_uploaded', (photo) => {
  console.log('New photo:', photo.url);
});

socket.on('payment_status', (payment) => {
  console.log('Payment:', payment.status);
});

// Emit events
socket.emit('service_update', { serviceId, status: 'completed' });
socket.emit('payment_status', { serviceId, amount: 150 });
```

## 🚢 Deployment

### Cloud Deployment Options

#### AWS
```bash
# Using AWS Elastic Beanstalk
eb create scooter-fleet-env
eb deploy
```

#### Heroku
```bash
heroku create your-app-name
git push heroku main
```

#### DigitalOcean (App Platform)
```bash
# Connect GitHub repository
# Deploy via dashboard
```

#### Railway/Render
- Connect GitHub repository
- Add environment variables
- Deploy automatically

### Production Checklist

- ✅ Use HTTPS (SSL certificate)
- ✅ Set JWT_SECRET to strong value
- ✅ Enable database backups
- ✅ Set NODE_ENV=production
- ✅ Configure database pooling
- ✅ Setup error logging (Sentry)
- ✅ Monitor uptime (UptimeRobot)
- ✅ Configure CORS for production URL
- ✅ Enable rate limiting
- ✅ Setup automated deployments

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
psql -U postgres -h localhost

# Verify DATABASE_URL
echo $DATABASE_URL

# Reset database
npm run migrate:reset
```

### WhatsApp Bot Not Responding
- Verify Twilio credentials in .env
- Check webhook URL is accessible
- Test with Twilio Sandbox first

### Socket.io Connection Issues
- Check CORS configuration
- Verify frontend URL in FRONTEND_URL env var
- Check firewall settings

### Payment Processing Fails
- Verify PayFast merchant credentials
- Check amount is valid (minimum 1 ZAR)
- Test with Sandbox first (change API URLs)

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete system architecture
- **[API_DOCS.md](./docs/API_DOCS.md)** - Full API reference
- **[DEPLOYMENT.md](./docs/DEPLOYMENT.md)** - Deployment guides
- **[SECURITY.md](./docs/SECURITY.md)** - Security best practices

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file

## 💬 Support

- **Issues**: GitHub Issues
- **Email**: support@scooterfleet.co.za
- **Docs**: https://docs.scooterfleet.co.za

## 🙏 Acknowledgments

Built for South African scooter entrepreneurs with ❤️

---

**Made with ❤️ for the South African delivery community**
