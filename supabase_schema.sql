-- ==========================================
-- GOVCONNECT: COMPLETE DATABASE SCHEMA
-- Compatible with PostgreSQL (Supabase, RDS, etc.)
-- ==========================================

-- 1. ENUMERATIONS (Pour garantir l'intégrité des données)
CREATE TYPE user_role AS ENUM ('citizen', 'staff', 'admin');
CREATE TYPE request_status AS ENUM ('Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed');
CREATE TYPE request_priority AS ENUM ('Low', 'Medium', 'High', 'Critical');

-- 2. USERS (Utilisateurs: Citoyens, Staff, Admins)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role DEFAULT 'citizen',
    phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. DEPARTMENTS (Départements municipaux)
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT
);

-- 4. CATEGORIES (Catégories de problèmes, liées à un département)
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    department_id INT REFERENCES departments(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT
);

-- 5. REQUESTS (Table principale des requêtes/plaintes)
CREATE TABLE requests (
    id SERIAL PRIMARY KEY,
    reference_id VARCHAR(50) UNIQUE NOT NULL, -- Ex: REQ-2026-041 pour affichage UI
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status request_status DEFAULT 'Pending',
    priority request_priority DEFAULT 'Medium',
    
    -- Localisation & Preuves (Ajouts suite à notre discussion)
    location_address VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    photo_url VARCHAR(1024),
    
    -- Relations
    citizen_id INT REFERENCES users(id) ON DELETE SET NULL,
    category_id INT REFERENCES categories(id) ON DELETE SET NULL,
    assigned_staff_id INT REFERENCES users(id) ON DELETE SET NULL, -- Le staff assigné à la tâche
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. REQUEST_UPDATES (Historique / Audit Trail)
CREATE TABLE request_updates (
    id SERIAL PRIMARY KEY,
    request_id INT REFERENCES requests(id) ON DELETE CASCADE,
    updated_by INT REFERENCES users(id) ON DELETE SET NULL,
    old_status request_status,
    new_status request_status,
    note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. NOTIFICATIONS (Optionnel : pour le système de cloche de l'UI)
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    request_id INT REFERENCES requests(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TRIGGERS (Automatisation)
-- Met à jour automatiquement "updated_at" quand on modifie une requête
-- ==========================================
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_timestamp_requests
BEFORE UPDATE ON requests
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();
