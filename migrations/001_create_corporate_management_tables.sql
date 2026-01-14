-- ============================================================================
-- CORPORATE MANAGEMENT PROFILE TABLES
-- Migration: 001_create_corporate_management_tables.sql
-- ============================================================================

-- Run this script against your MySQL database at 100.94.199.71
-- Database: (your database name)

-- ============================================================================
-- 1. CREATE CORPORATE_PROFILES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS corporate_profiles (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  user_id CHAR(36) NOT NULL,

  -- Professional Information
  title VARCHAR(255) NOT NULL DEFAULT 'Corporate Management',
  company VARCHAR(255) NOT NULL,
  department VARCHAR(255),
  years_with_company INT DEFAULT 0,

  -- Bio & Description
  bio TEXT,

  -- Media (stored as JSON array of URLs)
  cover_images JSON DEFAULT NULL,

  -- Social Links
  linkedin_url VARCHAR(512),

  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  -- Constraints
  UNIQUE KEY unique_user_id (user_id),
  INDEX idx_user_id (user_id),
  INDEX idx_company (company),
  INDEX idx_department (department)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 2. CREATE PROFILE_EXPERTISE TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS profile_expertise (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  corporate_profile_id CHAR(36) NOT NULL,

  skill VARCHAR(255) NOT NULL,
  display_order INT DEFAULT 0,

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  -- Constraints
  INDEX idx_corporate_profile_id (corporate_profile_id),
  FOREIGN KEY (corporate_profile_id) REFERENCES corporate_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 3. CREATE PROFILE_EDUCATION TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS profile_education (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  corporate_profile_id CHAR(36) NOT NULL,

  degree VARCHAR(255) NOT NULL,
  school VARCHAR(255) NOT NULL,
  year VARCHAR(50) NOT NULL,
  display_order INT DEFAULT 0,

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  -- Constraints
  INDEX idx_corporate_profile_id (corporate_profile_id),
  FOREIGN KEY (corporate_profile_id) REFERENCES corporate_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 4. CREATE PROFILE_ACHIEVEMENTS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS profile_achievements (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  corporate_profile_id CHAR(36) NOT NULL,

  achievement TEXT NOT NULL,
  display_order INT DEFAULT 0,

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  -- Constraints
  INDEX idx_corporate_profile_id (corporate_profile_id),
  FOREIGN KEY (corporate_profile_id) REFERENCES corporate_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 5. ADD LOCATION COLUMN TO USERS TABLE (if not exists)
-- ============================================================================

ALTER TABLE users ADD COLUMN IF NOT EXISTS location VARCHAR(255) DEFAULT NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar VARCHAR(512) DEFAULT NULL;

-- ============================================================================
-- 6. SAMPLE DATA (Optional - for testing)
-- ============================================================================

-- Uncomment below to insert sample data for testing:

/*
-- Sample User (update user_id to match an existing user in your users table)
INSERT INTO corporate_profiles (
  id,
  user_id,
  title,
  company,
  department,
  years_with_company,
  bio,
  cover_images,
  linkedin_url
) VALUES (
  UUID(),
  'your-existing-user-id-here', -- Replace with actual user ID
  'Corporate Management',
  'Perry Homes',
  'Corporate Operations',
  12,
  'Experienced corporate management professional with over 12 years at Perry Homes, specializing in operational excellence, strategic planning, and team development.',
  JSON_ARRAY(
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop',
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=400&fit=crop'
  ),
  'https://linkedin.com/in/example'
);

-- Get the profile ID for the sample data
SET @profile_id = (SELECT id FROM corporate_profiles WHERE user_id = 'your-existing-user-id-here');

-- Sample Expertise
INSERT INTO profile_expertise (id, corporate_profile_id, skill, display_order) VALUES
  (UUID(), @profile_id, 'Strategic Planning', 0),
  (UUID(), @profile_id, 'Operations Management', 1),
  (UUID(), @profile_id, 'Team Leadership', 2),
  (UUID(), @profile_id, 'Process Optimization', 3),
  (UUID(), @profile_id, 'Stakeholder Relations', 4),
  (UUID(), @profile_id, 'Project Management', 5);

-- Sample Education
INSERT INTO profile_education (id, corporate_profile_id, degree, school, year, display_order) VALUES
  (UUID(), @profile_id, 'MBA in Business Administration', 'University of Houston', '2011', 0),
  (UUID(), @profile_id, 'Bachelor of Science in Management', 'Texas A&M University', '2007', 1);

-- Sample Achievements
INSERT INTO profile_achievements (id, corporate_profile_id, achievement, display_order) VALUES
  (UUID(), @profile_id, 'Led operational transformation initiative resulting in 30% efficiency improvement', 0),
  (UUID(), @profile_id, 'Recipient of Perry Homes Leadership Excellence Award (2020)', 1),
  (UUID(), @profile_id, 'Established company-wide best practices framework', 2),
  (UUID(), @profile_id, 'Mentored over 50 team members across departments', 3);
*/

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Run these to verify tables were created:
-- SHOW TABLES LIKE '%corporate%';
-- SHOW TABLES LIKE '%profile%';
-- DESCRIBE corporate_profiles;
-- DESCRIBE profile_expertise;
-- DESCRIBE profile_education;
-- DESCRIBE profile_achievements;
