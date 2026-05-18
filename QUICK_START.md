# Quick Start Guide - Scooter Fleet Management Platform

## 🚀 5-Minute Setup

### Step 1: Clone & Install

```bash
# Clone repository
git clone https://github.com/yourusername/scooter-fleet.git
cd scooter-fleet

# Install all dependencies
npm install:all
# (or manually: cd backend && npm install && cd ../frontend && npm install)
```

### Step 2: Configure Environment

```bash
# Copy example env file
cp backend/.env.example backend/.env

# Edit with your credentials
nano backend/.env
```

Required values:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Random 32+ character string
- `TWILIO_ACCOUNT_SID` - Your Twilio account
- `PAYFAST_MERCHANT_ID` - PayFast merchant account

### Step 3: Setup Database

```bash
# Create database
createdb scooter_fleet

# Run migrations
cd backend
npm run migrate
cd ..
```

### Step 4: Start Services

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev

# Terminal 3: Mechanic Bot (Optional)
cd mechanic-bot
python mechanic_bot.py
```

Access:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api/docs

---

## 📝 First Steps

### 1. Create Owner Account

Visit http://localhost:3000
- Click "Sign Up"
- Role: "Owner"
- Enter email, phone, password
- Click "Create Account"

### 2. Add Your First Scooter

- Dashboard → Add New Scooter
- Model: "Xiaomi Pro 3"
- Daily Cost: "150" (ZAR)
- License Plate: "GP 23 XX SC"
- Click "Add Scooter"

### 3. Create Driver Account

- Sign Out → Sign Up
- Role: "Driver"
- Email: "driver@example.com"
- Phone: "+27123456789"
- Click "Create Account"

### 4. Assign Scooter to Driver

- Owner Dashboard
- Click on scooter → "Assign to Driver"
- Select driver
- Click "Assign"

### 5. Create Service Request

- Driver App
- Click "Start Service" on assigned scooter
- Large PIN displays (e.g., 456789)

### 6. Test WhatsApp Bot (Optional)

- Join Twilio WhatsApp Sandbox
- Message WhatsApp bot number
- Bot responds with menu
- Test quote submission

---

## 🛠️ Development Tips

### Useful Commands

```bash
# Backend
npm run dev          # Start with auto-reload
npm test             # Run tests
npm run lint         # Check code quality
npm run migrate      # Run database migrations

# Frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run test         # Run tests
npm run lint         # Check code quality
```

### Database CLI

```bash
# Connect to database
psql scooter_fleet

# List tables
\dt

# Check migrations
SELECT * FROM pg_catalog.pg_tables WHERE schemaname != 'pg_catalog';

# Reset database (dev only!)
npm run migrate:reset
```

### Testing API Endpoints

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"owner@example.com","password":"password123"}'

# Create scooter
curl -X POST http://localhost:3001/api/scooters \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"model":"Xiaomi Pro","cost":150,"licensePlate":"GP 23 XX"}'

# List scooters
curl -X GET http://localhost:3001/api/scooters \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🔧 Common Issues

### Port Already in Use

```bash
# Find process on port 3001
lsof -i :3001

# Kill process
kill -9 <PID>
```

### Database Connection Error

```bash
# Check PostgreSQL is running
psql -U postgres

# Check DATABASE_URL is correct
echo $DATABASE_URL

# Verify database exists
psql -l
```

### WhatsApp Bot Not Responding

1. Verify Twilio credentials in .env
2. Check webhook URL is accessible
3. Test with Twilio Console first
4. Check bot logs for errors

---

## 📚 Next Steps

1. **Deploy Frontend**: Vercel, Netlify, or Docker
2. **Deploy Backend**: Heroku, Railway, or Docker
3. **Setup Email**: SendGrid for notifications
4. **Enable Analytics**: Mixpanel or Segment
5. **Setup CDN**: CloudFlare for faster delivery
6. **Enable HTTPS**: Let's Encrypt certificate

---

## 🆘 Need Help?

- **Docs**: Read ARCHITECTURE.md for detailed info
- **Issues**: Check GitHub Issues
- **Discord**: Join our community
- **Email**: support@scooterfleet.co.za

---

Happy building! 🚀
