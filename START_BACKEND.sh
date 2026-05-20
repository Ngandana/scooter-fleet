#!/bin/bash
# Quick Start Guide for Scooter Fleet Backend

echo "🚀 Scooter Fleet Backend - Setup & Run"
echo "========================================"
echo ""

# Step 1: Navigate to backend
cd backend

# Step 2: Install dependencies
echo "📦 Installing dependencies..."
npm install

# Step 3: Show .env reminder
echo ""
echo "⚙️  Environment configured in .env file"
echo "   - DATABASE_URL: postgresql://localhost:5432/scooter_fleet"
echo "   - PORT: 3001"
echo "   - FRONTEND_URL: http://localhost:3000"
echo ""

# Step 4: Create directories
echo "📁 Creating directory structure..."
node create-dirs.js

# Step 5: Start the server
echo ""
echo "▶️  Starting backend server..."
npm run dev

# Backend will now run on http://localhost:3001
# Test with: curl http://localhost:3001/health
