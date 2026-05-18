-- Scooter Fleet Management Platform - Database Schema
-- PostgreSQL 12+

-- Enable UUID support
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) CHECK (role IN ('owner', 'driver', 'mechanic')) NOT NULL,
  business_name VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Scooters table
CREATE TABLE IF NOT EXISTS scooters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  model VARCHAR(255) NOT NULL,
  cost DECIMAL(10, 2) NOT NULL,
  license_plate VARCHAR(50),
  color VARCHAR(50),
  year_of_manufacture INT,
  status VARCHAR(50) CHECK (status IN ('available', 'assigned', 'in_service', 'maintenance', 'repair')) DEFAULT 'available',
  purchase_cost DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Assignments table (Scooter to Driver)
CREATE TABLE IF NOT EXISTS assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scooter_id UUID NOT NULL REFERENCES scooters(id) ON DELETE CASCADE,
  driver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP,
  status VARCHAR(50) CHECK (status IN ('active', 'completed', 'cancelled')) DEFAULT 'active',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scooter_id UUID NOT NULL REFERENCES scooters(id) ON DELETE CASCADE,
  driver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mechanic_id UUID REFERENCES users(id) ON DELETE SET NULL,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_type VARCHAR(100) NOT NULL,
  description TEXT,
  quote DECIMAL(10, 2),
  cost DECIMAL(10, 2),
  status VARCHAR(50) CHECK (status IN ('pending', 'quoted', 'approved', 'in_progress', 'completed', 'cancelled')) DEFAULT 'pending',
  requested_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completion_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Photos table (Service proof)
CREATE TABLE IF NOT EXISTS photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  uploaded_by VARCHAR(50) CHECK (uploaded_by IN ('driver', 'mechanic', 'owner')),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'refunded')) DEFAULT 'pending',
  payment_method VARCHAR(50) CHECK (payment_method IN ('payfast', 'stripe', 'cash', 'bank_transfer')),
  transaction_id VARCHAR(255),
  reference_number VARCHAR(255),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  paid_at TIMESTAMP
);

-- Service confirmations table
CREATE TABLE IF NOT EXISTS service_confirmations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  confirmed_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) CHECK (role IN ('driver', 'mechanic', 'owner')),
  notes TEXT,
  confirmed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Maintenance schedule table
CREATE TABLE IF NOT EXISTS maintenance_schedules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scooter_id UUID NOT NULL REFERENCES scooters(id) ON DELETE CASCADE,
  service_type VARCHAR(100) NOT NULL,
  frequency VARCHAR(50),
  last_service_date TIMESTAMP,
  next_service_date TIMESTAMP,
  status VARCHAR(50) CHECK (status IN ('active', 'completed', 'skipped')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_scooters_owner ON scooters(owner_id);
CREATE INDEX idx_scooters_status ON scooters(status);
CREATE INDEX idx_assignments_scooter ON assignments(scooter_id);
CREATE INDEX idx_assignments_driver ON assignments(driver_id);
CREATE INDEX idx_assignments_status ON assignments(status);
CREATE INDEX idx_services_scooter ON services(scooter_id);
CREATE INDEX idx_services_driver ON services(driver_id);
CREATE INDEX idx_services_mechanic ON services(mechanic_id);
CREATE INDEX idx_services_status ON services(status);
CREATE INDEX idx_services_owner ON services(owner_id);
CREATE INDEX idx_photos_service ON photos(service_id);
CREATE INDEX idx_payments_service ON payments(service_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_confirmations_service ON service_confirmations(service_id);
CREATE INDEX idx_maintenance_scooter ON maintenance_schedules(scooter_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Create view for owner dashboard
CREATE VIEW owner_dashboard_stats AS
SELECT 
  s.owner_id,
  COUNT(DISTINCT s.id) as total_scooters,
  COUNT(DISTINCT CASE WHEN s.status = 'available' THEN s.id END) as available_scooters,
  COUNT(DISTINCT CASE WHEN s.status = 'assigned' THEN s.id END) as assigned_scooters,
  COUNT(DISTINCT svc.id) as total_services,
  COUNT(DISTINCT CASE WHEN svc.status = 'completed' THEN svc.id END) as completed_services,
  COALESCE(SUM(p.amount), 0) as total_revenue
FROM scooters s
LEFT JOIN services svc ON s.id = svc.scooter_id
LEFT JOIN payments p ON svc.id = p.service_id AND p.status = 'completed'
GROUP BY s.owner_id;

-- Create view for pending services
CREATE VIEW pending_services_view AS
SELECT 
  s.id,
  s.scooter_id,
  sc.model,
  sc.license_plate,
  d.email as driver_email,
  d.phone as driver_phone,
  o.email as owner_email,
  s.service_type,
  s.status,
  s.requested_date
FROM services s
JOIN scooters sc ON s.scooter_id = sc.id
JOIN users d ON s.driver_id = d.id
JOIN users o ON s.owner_id = o.id
WHERE s.status IN ('pending', 'quoted', 'approved')
ORDER BY s.requested_date DESC;
