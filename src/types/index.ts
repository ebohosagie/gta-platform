export type UserRole = 'student' | 'admin'
export type CourseStatus = 'draft' | 'published'
export type EnrollmentStatus = 'pending_payment' | 'active' | 'completed'
export type AssignmentStatus = 'pending' | 'submitted' | 'graded'
export type PaymentStatus = 'pending' | 'success' | 'failed'

export interface Profile {
  id: string
  full_name: string
  email: string
  phone?: string
  role: UserRole
  avatar_url?: string
  bio?: string
  created_at: string
  updated_at: string
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  short_description?: string
  thumbnail_url?: string
  price: number
  duration_weeks?: number
  level: string
  tags?: string[]
  status: CourseStatus
  created_by?: string
  created_at: string
  updated_at: string
}

export interface CourseModule {
  id: string
  course_id: string
  title: string
  description?: string
  content?: string
  video_url?: string
  order_index: number
  created_at: string
}

export interface Enrollment {
  id: string
  student_id: string
  course_id: string
  status: EnrollmentStatus
  enrolled_at: string
  completed_at?: string
  course?: Course
  student?: Profile
}

export interface Assignment {
  id: string
  course_id: string
  title: string
  description: string
  due_date?: string
  max_score: number
  created_by?: string
  created_at: string
  course?: Course
}

export interface AssignmentSubmission {
  id: string
  assignment_id: string
  student_id: string
  content?: string
  file_url?: string
  file_name?: string
  status: AssignmentStatus
  score?: number
  feedback?: string
  submitted_at: string
  graded_at?: string
  graded_by?: string
  student?: Profile
  assignment?: Assignment
}

export interface Payment {
  id: string
  student_id: string
  course_id: string
  enrollment_id?: string
  amount: number
  currency: string
  paystack_reference?: string
  paystack_transaction_id?: string
  status: PaymentStatus
  paid_at?: string
  created_at: string
  course?: Course
  student?: Profile
}

export interface AIChatMessage {
  id?: string
  role: 'user' | 'assistant'
  content: string
  created_at?: string
}
