-- Nakshatra App Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  auth_provider TEXT,
  auth_id TEXT UNIQUE,
  email TEXT,
  name TEXT,
  
  birth_date DATE,
  birth_time TIME,
  birth_time_unknown BOOLEAN DEFAULT false,
  birth_city TEXT,
  birth_lat DECIMAL(10, 8),
  birth_lng DECIMAL(11, 8),
  birth_timezone TEXT,
  
  nakshatra_id INTEGER CHECK (nakshatra_id >= 1 AND nakshatra_id <= 27),
  nakshatra_pada INTEGER CHECK (nakshatra_pada >= 1 AND nakshatra_pada <= 4),
  rashi_id INTEGER CHECK (rashi_id >= 1 AND rashi_id <= 12),
  moon_longitude DECIMAL(10, 6),
  
  language TEXT DEFAULT 'hinglish',
  notifications_enabled BOOLEAN DEFAULT true,
  notification_time TIME DEFAULT '08:00'
);

-- 2. Anonymous sessions
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  device_fingerprint TEXT,
  
  birth_date DATE,
  birth_time TIME,
  birth_time_unknown BOOLEAN DEFAULT false,
  birth_city TEXT,
  birth_lat DECIMAL(10, 8),
  birth_lng DECIMAL(11, 8),
  
  nakshatra_id INTEGER,
  nakshatra_pada INTEGER,
  
  converted_to_user_id UUID REFERENCES users(id)
);

-- 3. Compatibility checks
CREATE TABLE IF NOT EXISTS compatibility_checks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  user_id UUID REFERENCES users(id),
  session_id UUID REFERENCES sessions(id),
  
  person_a_nakshatra INTEGER NOT NULL,
  person_b_nakshatra INTEGER NOT NULL,
  score INTEGER NOT NULL,
  
  shared BOOLEAN DEFAULT false,
  share_platform TEXT
);

-- 4. Analytics events
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  event_type TEXT NOT NULL,
  user_id UUID REFERENCES users(id),
  session_id UUID REFERENCES sessions(id),
  
  metadata JSONB DEFAULT '{}'
);

-- 5. Daily insights (pre-generated content)
CREATE TABLE IF NOT EXISTS daily_insights (
  id SERIAL PRIMARY KEY,
  nakshatra_id INTEGER NOT NULL,
  date DATE NOT NULL,
  
  vibe TEXT NOT NULL,
  vibe_emoji TEXT,
  vibe_score INTEGER,
  lucky_hours TEXT,
  color TEXT,
  color_hex TEXT,
  tip TEXT,
  tip_category TEXT,
  affirmation TEXT,
  lucky_number INTEGER,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(nakshatra_id, date)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_users_nakshatra ON users(nakshatra_id);
CREATE INDEX IF NOT EXISTS idx_users_auth_id ON users(auth_id);
CREATE INDEX IF NOT EXISTS idx_sessions_created ON sessions(created_at);
CREATE INDEX IF NOT EXISTS idx_sessions_device ON sessions(device_fingerprint);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_events_created ON events(created_at);
CREATE INDEX IF NOT EXISTS idx_daily_insights_lookup ON daily_insights(nakshatra_id, date);

-- Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE compatibility_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_insights ENABLE ROW LEVEL SECURITY;

-- Sessions: public access (anonymous)
CREATE POLICY "Anyone can create sessions" ON sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view sessions" ON sessions FOR SELECT USING (true);
CREATE POLICY "Anyone can update sessions" ON sessions FOR UPDATE USING (true);

-- Compatibility: public access
CREATE POLICY "Anyone can create compatibility" ON compatibility_checks FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view compatibility" ON compatibility_checks FOR SELECT USING (true);

-- Events: write-only
CREATE POLICY "Anyone can create events" ON events FOR INSERT WITH CHECK (true);
CREATE POLICY "Service can view events" ON events FOR SELECT USING (auth.role() = 'service_role');

-- Daily insights: public read, service write
CREATE POLICY "Anyone can view insights" ON daily_insights FOR SELECT USING (true);
CREATE POLICY "Service can manage insights" ON daily_insights FOR ALL USING (auth.role() = 'service_role');

-- Users: own data only
CREATE POLICY "Users view own" ON users FOR SELECT USING (auth.uid()::text = auth_id);
CREATE POLICY "Users update own" ON users FOR UPDATE USING (auth.uid()::text = auth_id);
CREATE POLICY "Service manages users" ON users FOR ALL USING (auth.role() = 'service_role');

-- Auto-update timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();
