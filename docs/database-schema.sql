CREATE TYPE role AS ENUM ('USER', 'HOSPITAL', 'ADMIN');
CREATE TYPE emergency_request_status AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'ADMITTED');
CREATE TYPE query_status AS ENUM ('OPEN', 'ANSWERED');

CREATE TABLE users (
  id UUID PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role role NOT NULL DEFAULT 'USER',
  phone VARCHAR(20),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE hospitals (
  id UUID PRIMARY KEY,
  name VARCHAR(150) UNIQUE NOT NULL,
  address TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  total_beds INT NOT NULL,
  available_beds INT NOT NULL,
  icu_available INT NOT NULL,
  ventilators_available INT NOT NULL,
  emergency_status BOOLEAN NOT NULL DEFAULT FALSE,
  contact_number VARCHAR(20) NOT NULL,
  registration_approved BOOLEAN NOT NULL DEFAULT FALSE,
  staff_user_id UUID UNIQUE REFERENCES users(id),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE emergency_requests (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  hospital_id UUID NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
  status emergency_request_status NOT NULL DEFAULT 'PENDING',
  timestamp TIMESTAMP NOT NULL DEFAULT NOW(),
  user_lat DOUBLE PRECISION NOT NULL,
  user_lng DOUBLE PRECISION NOT NULL,
  notes TEXT
);

CREATE TABLE medical_queries (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  hospital_id UUID REFERENCES hospitals(id) ON DELETE SET NULL,
  question TEXT NOT NULL,
  answer TEXT,
  status query_status NOT NULL DEFAULT 'OPEN',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE announcements (
  id UUID PRIMARY KEY,
  title VARCHAR(150) UNIQUE NOT NULL,
  content TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE system_logs (
  id UUID PRIMARY KEY,
  level VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
