#!/usr/bin/env node

/**
 * Scooter Fleet Platform - Project Initializer
 * This script creates the complete project structure
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = process.cwd();

// Define directory structure
const dirs = [
  'backend/src/config',
  'backend/src/middleware',
  'backend/src/models',
  'backend/src/routes',
  'backend/src/services',
  'backend/src/controllers',
  'backend/migrations',
  'frontend/app/auth',
  'frontend/app/dashboard',
  'frontend/app/scooters',
  'frontend/components/layout',
  'frontend/components/dashboard',
  'frontend/lib',
  'frontend/public',
  'driver-app/src/components',
  'driver-app/src/pages',
  'driver-app/public',
  'mechanic-bot/src',
  'mechanic-bot/handlers',
];

const files = {
  'backend/package.json': `{
  "name": "scooter-fleet-backend",
  "version": "1.0.0",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "pg": "^8.10.0",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "dotenv": "^16.3.1",
    "socket.io": "^4.7.1",
    "uuid": "^9.0.1"
  }
}`,

  'backend/.env.example': `DATABASE_URL=postgresql://user:password@localhost:5432/scooter_fleet
JWT_SECRET=your_jwt_secret_key
PORT=3001`,

  'backend/src/index.js': `const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(\`Backend running on \${PORT}\`);
});`,

  'frontend/package.json': `{
  "name": "scooter-fleet-frontend",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0"
  }
}`,

  'frontend/app/layout.js': `export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}`,

  'frontend/app/page.js': `export default function Home() {
  return <div>Welcome to Scooter Fleet Platform</div>;
}`,

  'driver-app/package.json': `{
  "name": "driver-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "react-scripts start",
    "build": "react-scripts build"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}`,

  'mechanic-bot/requirements.txt': `twilio==9.0.0
requests==2.31.0
python-dotenv==1.0.0`,

  'docker-compose.yml': `version: '3.8'
services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: scooter_user
      POSTGRES_PASSWORD: scooter_password
      POSTGRES_DB: scooter_fleet
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:`,

  'README.md': `# Scooter Fleet Management Platform

A comprehensive platform for managing delivery scooter fleets with payment tracking, maintenance verification, and WhatsApp integration.

## Tech Stack
- Backend: Node.js + Express
- Frontend: Next.js + React
- Database: PostgreSQL
- Bot: Python + Twilio

## Quick Start
\`\`\`bash
npm install
docker-compose up
cd backend && npm install && npm run dev
cd ../frontend && npm install && npm run dev
\`\`\``
};

// Create directories
console.log('Creating directories...');
dirs.forEach((dir) => {
  const fullPath = path.join(BASE_DIR, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ ${dir}`);
  }
});

// Create files
console.log('\nCreating files...');
Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(BASE_DIR, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, content);
    console.log(`✓ ${filePath}`);
  }
});

console.log('\n✅ Project initialized!');
