-- ============================================================
-- GIANT TECH ACADEMY — Full Database Schema
-- Run this entirely in Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- ENUMS
CREATE TYPE user_role        AS ENUM ('student', 'admin');
CREATE TYPE course_status    AS ENUM ('draft', 'published');
CREATE TYPE enrollment_status AS ENUM ('pending_payment', 'active', 'completed');
CREATE TYPE assignment_status AS ENUM ('pending', 'submitted', 'graded');
CREATE TYPE payment_status   AS ENUM ('pending', 'success', 'failed');

-- ─────────────────────────────────────────
-- PROFILES  (extends Supabase auth.users)
-- ─────────────────────────────────────────
CREATE TABLE profiles (
  id           UUID        REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name    TEXT        NOT NULL,
  email        TEXT        NOT NULL,
  phone        TEXT,
  role         user_role   NOT NULL DEFAULT 'student',
  avatar_url   TEXT,
  bio          TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- COURSES
-- ─────────────────────────────────────────
CREATE TABLE courses (
  id                UUID          DEFAULT gen_random_uuid() PRIMARY KEY,
  title             TEXT          NOT NULL,
  slug              TEXT          UNIQUE NOT NULL,
  description       TEXT          NOT NULL,
  short_description TEXT,
  thumbnail_url     TEXT,
  price             DECIMAL(10,2) NOT NULL DEFAULT 0,
  duration_weeks    INTEGER,
  level             TEXT          NOT NULL DEFAULT 'Beginner',
  tags              TEXT[],
  status            course_status NOT NULL DEFAULT 'draft',
  created_by        UUID          REFERENCES profiles(id) ON DELETE SET NULL,
  created_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- COURSE MODULES
-- ─────────────────────────────────────────
CREATE TABLE course_modules (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id   UUID        NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title       TEXT        NOT NULL,
  description TEXT,
  content     TEXT,          -- Markdown / lesson notes
  video_url   TEXT,          -- Supabase Storage or YouTube embed URL
  order_index INTEGER     NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- ENROLLMENTS
-- ─────────────────────────────────────────
CREATE TABLE enrollments (
  id           UUID              DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id   UUID              NOT NULL REFERENCES profiles(id)  ON DELETE CASCADE,
  course_id    UUID              NOT NULL REFERENCES courses(id)   ON DELETE CASCADE,
  status       enrollment_status NOT NULL DEFAULT 'pending_payment',
  enrolled_at  TIMESTAMPTZ       NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE (student_id, course_id)
);

-- ─────────────────────────────────────────
-- COURSE PROGRESS
-- ─────────────────────────────────────────
CREATE TABLE course_progress (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id   UUID        NOT NULL REFERENCES profiles(id)        ON DELETE CASCADE,
  course_id    UUID        NOT NULL REFERENCES courses(id)         ON DELETE CASCADE,
  module_id    UUID        NOT NULL REFERENCES course_modules(id)  ON DELETE CASCADE,
  completed    BOOLEAN     NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  UNIQUE (student_id, module_id)
);

-- ─────────────────────────────────────────
-- ASSIGNMENTS
-- ─────────────────────────────────────────
CREATE TABLE assignments (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id   UUID        NOT NULL REFERENCES courses(id)  ON DELETE CASCADE,
  title       TEXT        NOT NULL,
  description TEXT        NOT NULL,
  due_date    TIMESTAMPTZ,
  max_score   INTEGER     NOT NULL DEFAULT 100,
  created_by  UUID        REFERENCES profiles(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- ASSIGNMENT SUBMISSIONS
-- ─────────────────────────────────────────
CREATE TABLE assignment_submissions (
  id            UUID              DEFAULT gen_random_uuid() PRIMARY KEY,
  assignment_id UUID              NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_id    UUID              NOT NULL REFERENCES profiles(id)    ON DELETE CASCADE,
  content       TEXT,
  file_url      TEXT,
  file_name     TEXT,
  status        assignment_status NOT NULL DEFAULT 'submitted',
  score         INTEGER,
  feedback      TEXT,
  submitted_at  TIMESTAMPTZ       NOT NULL DEFAULT NOW(),
  graded_at     TIMESTAMPTZ,
  graded_by     UUID              REFERENCES profiles(id) ON DELETE SET NULL,
  UNIQUE (assignment_id, student_id)
);

-- ─────────────────────────────────────────
-- PAYMENTS
-- ─────────────────────────────────────────
CREATE TABLE payments (
  id                       UUID           DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id               UUID           NOT NULL REFERENCES profiles(id)    ON DELETE CASCADE,
  course_id                UUID           NOT NULL REFERENCES courses(id)     ON DELETE CASCADE,
  enrollment_id            UUID           REFERENCES enrollments(id)          ON DELETE SET NULL,
  amount                   DECIMAL(10,2)  NOT NULL,
  currency                 TEXT           NOT NULL DEFAULT 'NGN',
  paystack_reference       TEXT           UNIQUE,
  paystack_transaction_id  TEXT,
  status                   payment_status NOT NULL DEFAULT 'pending',
  paid_at                  TIMESTAMPTZ,
  created_at               TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- AI CHAT HISTORY
-- ─────────────────────────────────────────
CREATE TABLE ai_chat_history (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id  UUID        NOT NULL REFERENCES courses(id)  ON DELETE CASCADE,
  role       TEXT        NOT NULL CHECK (role IN ('user', 'assistant')),
  content    TEXT        NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────
CREATE INDEX idx_enrollments_student      ON enrollments(student_id);
CREATE INDEX idx_enrollments_course       ON enrollments(course_id);
CREATE INDEX idx_enrollments_status       ON enrollments(status);
CREATE INDEX idx_submissions_assignment   ON assignment_submissions(assignment_id);
CREATE INDEX idx_submissions_student      ON assignment_submissions(student_id);
CREATE INDEX idx_submissions_status       ON assignment_submissions(status);
CREATE INDEX idx_ai_chat_student_course   ON ai_chat_history(student_id, course_id);
CREATE INDEX idx_progress_student_course  ON course_progress(student_id, course_id);
CREATE INDEX idx_courses_status           ON courses(status);
CREATE INDEX idx_courses_slug             ON courses(slug);
CREATE INDEX idx_payments_reference       ON payments(paystack_reference);
CREATE INDEX idx_payments_status          ON payments(status);
CREATE INDEX idx_modules_course_order     ON course_modules(course_id, order_index);

-- ─────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────
ALTER TABLE profiles              ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses               ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_modules        ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments           ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_progress       ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments           ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments              ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_chat_history       ENABLE ROW LEVEL SECURITY;

-- Helper: is the current user an admin?
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- PROFILES
CREATE POLICY "own_profile_select"   ON profiles FOR SELECT USING (id = auth.uid() OR is_admin());
CREATE POLICY "own_profile_update"   ON profiles FOR UPDATE USING (id = auth.uid() OR is_admin());
CREATE POLICY "admin_profile_insert" ON profiles FOR INSERT WITH CHECK (is_admin());

-- COURSES
CREATE POLICY "published_courses_public"  ON courses FOR SELECT USING (status = 'published' OR is_admin());
CREATE POLICY "admin_courses_all"         ON courses FOR ALL    USING (is_admin());

-- COURSE MODULES
CREATE POLICY "enrolled_or_admin_modules" ON course_modules FOR SELECT USING (
  is_admin() OR EXISTS (
    SELECT 1 FROM enrollments
    WHERE student_id = auth.uid() AND course_id = course_modules.course_id AND status = 'active'
  )
);
CREATE POLICY "admin_modules_all"         ON course_modules FOR ALL USING (is_admin());

-- ENROLLMENTS
CREATE POLICY "own_enrollments_select"  ON enrollments FOR SELECT USING (student_id = auth.uid() OR is_admin());
CREATE POLICY "own_enrollments_insert"  ON enrollments FOR INSERT WITH CHECK (student_id = auth.uid());
CREATE POLICY "admin_enrollments_update" ON enrollments FOR UPDATE USING (is_admin());

-- PROGRESS
CREATE POLICY "own_progress_all"   ON course_progress FOR ALL   USING (student_id = auth.uid());
CREATE POLICY "admin_progress_all" ON course_progress FOR SELECT USING (is_admin());

-- ASSIGNMENTS
CREATE POLICY "enrolled_or_admin_assignments" ON assignments FOR SELECT USING (
  is_admin() OR EXISTS (
    SELECT 1 FROM enrollments
    WHERE student_id = auth.uid() AND course_id = assignments.course_id AND status = 'active'
  )
);
CREATE POLICY "admin_assignments_all" ON assignments FOR ALL USING (is_admin());

-- SUBMISSIONS
CREATE POLICY "own_submissions_all"   ON assignment_submissions FOR ALL    USING (student_id = auth.uid());
CREATE POLICY "admin_submissions_all" ON assignment_submissions FOR ALL    USING (is_admin());

-- PAYMENTS
CREATE POLICY "own_payments_select"  ON payments FOR SELECT USING (student_id = auth.uid() OR is_admin());
CREATE POLICY "own_payments_insert"  ON payments FOR INSERT WITH CHECK (student_id = auth.uid());
CREATE POLICY "admin_payments_update" ON payments FOR UPDATE USING (is_admin());

-- AI CHAT
CREATE POLICY "own_ai_chat_all"   ON ai_chat_history FOR ALL USING (student_id = auth.uid());
CREATE POLICY "admin_ai_chat_all" ON ai_chat_history FOR SELECT USING (is_admin());

-- ─────────────────────────────────────────
-- TRIGGERS
-- ─────────────────────────────────────────

-- Auto-create profile when a user signs up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, email, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Student'),
    NEW.email,
    NEW.raw_user_meta_data->>'phone'
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Auto-activate enrollment when payment is marked success
CREATE OR REPLACE FUNCTION activate_enrollment_on_payment()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF NEW.status = 'success' AND (OLD.status IS DISTINCT FROM 'success') THEN
    UPDATE enrollments SET status = 'active' WHERE id = NEW.enrollment_id;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_payment_success
  AFTER UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION activate_enrollment_on_payment();

-- Auto-update updated_at on profiles and courses
CREATE OR REPLACE FUNCTION touch_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TRIGGER courses_updated_at BEFORE UPDATE ON courses
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- ─────────────────────────────────────────
-- SEED DATA — 6 starter courses
-- ─────────────────────────────────────────
INSERT INTO courses (title, slug, description, short_description, price, duration_weeks, level, tags, status)
VALUES
  ('Web Development',    'web-development',    'Learn how to build websites from scratch using HTML, CSS, and JavaScript. You will graduate with a real portfolio of projects.',             'Build websites with HTML, CSS & JS',   25000, 8, 'Beginner',           ARRAY['HTML','CSS','JavaScript'],        'published'),
  ('Python Programming', 'python-programming', 'Code real applications, automation scripts, and simple AI projects using Python — one of the world''s most in-demand languages.',         'Code apps & automation with Python',   25000, 6, 'Beginner–Intermediate', ARRAY['Python','Automation','AI Basics'], 'published'),
  ('Robotics for Kids',  'robotics-kids',      'Hands-on training for kids aged 8–16 using simple robotics kits and logic building exercises. Build real moving machines!',              'Build robots with hardware & logic',   20000, 4, 'Kids (8–16)',         ARRAY['Robotics','Logic','Hardware'],    'published'),
  ('Graphic Design',     'graphic-design',     'Learn Canva and Photoshop for designing posters, brand identities, and social media content. Launch a freelance design career.',         'Design with Canva & Photoshop',        20000, 6, 'All Levels',          ARRAY['Canva','Photoshop','Branding'],   'published'),
  ('Video Editing',      'video-editing',      'Master CapCut and Premiere Pro for content creation, YouTube videos, brand films, and social media reels with colour grading.',         'Edit videos with CapCut & Premiere',   20000, 4, 'All Levels',          ARRAY['CapCut','Premiere Pro','Content'],'published'),
  ('Data Analysis',      'data-analysis',      'Learn Excel, charts, and basic data skills for jobs and freelancing. Turn raw data into clear, actionable business insights.',          'Analyse data with Excel & charts',     22000, 5, 'Beginner',            ARRAY['Excel','Charts','Insights'],      'published');

-- ─────────────────────────────────────────
-- STORAGE BUCKETS  (run separately in Supabase Dashboard → Storage)
-- ─────────────────────────────────────────
-- Create these buckets manually:
--   course-thumbnails  (public)
--   course-videos      (private)
--   assignment-submissions (private)
--   avatars            (public)
--   projects           (public)
