import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['STUDENT', 'RECRUITER']),
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

export const studentProfileSchema = z.object({
  bio: z.string().max(500, 'Bio must be under 500 characters').optional(),
  college: z.string().optional(),
  degree: z.string().optional(),
  year: z.coerce.number().min(1).max(6).optional(),
  domain: z.array(z.string()).optional(),
  skills: z.array(z.string()).optional(),
  github: z.string().url('Invalid URL').optional().or(z.literal('')),
  linkedin: z.string().url('Invalid URL').optional().or(z.literal('')),
  portfolio: z.string().url('Invalid URL').optional().or(z.literal('')),
  location: z.string().optional(),
  lookingFor: z.array(z.string()).optional(),
  availability: z.boolean().optional(),
})

export const recruiterProfileSchema = z.object({
  company: z.string().min(1, 'Company name is required'),
  designation: z.string().optional(),
  companySize: z.string().optional(),
  industry: z.string().optional(),
  website: z.string().url('Invalid URL').optional().or(z.literal('')),
  linkedin: z.string().url('Invalid URL').optional().or(z.literal('')),
  about: z.string().max(1000).optional(),
})

export const projectSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100),
  description: z.string().min(50, 'Description must be at least 50 characters').max(2000),
  techStack: z.array(z.string()).min(1, 'Add at least one technology'),
  githubUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  demoUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  type: z.enum(['PERSONAL', 'TEAM', 'HACKATHON', 'RESEARCH', 'OPEN_SOURCE', 'INTERNSHIP']),
  status: z.string().optional(),
  isPublic: z.boolean().default(true),
  impactMetrics: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
})

export const ideaSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100),
  problem: z.string().min(50, 'Problem statement must be at least 50 characters').max(2000),
  solution: z.string().min(50, 'Solution must be at least 50 characters').max(2000),
  targetUsers: z.string().min(20, 'Target users must be at least 20 characters').max(500),
  stage: z.enum(['CONCEPT', 'RESEARCH', 'PROTOTYPE', 'MVP', 'SCALING']),
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'ABANDONED']),
  collaborationNeeds: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  isPublic: z.boolean().default(true),
})

export const collaborationRequestSchema = z.object({
  toUserId: z.string(),
  projectId: z.string().optional(),
  ideaId: z.string().optional(),
  type: z.enum(['INVITE', 'APPLY']),
  message: z.string().max(500).optional(),
  role: z.string().optional(),
})

export const outreachSchema = z.object({
  studentId: z.string(),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  message: z.string().min(20, 'Message must be at least 20 characters').max(2000),
})

export const reportSchema = z.object({
  targetType: z.enum(['USER', 'PROJECT', 'IDEA']),
  targetId: z.string(),
  reason: z.string().min(20, 'Please provide more detail').max(1000),
})

export const searchStudentsSchema = z.object({
  query: z.string().optional(),
  skills: z.array(z.string()).optional(),
  college: z.string().optional(),
  domain: z.array(z.string()).optional(),
  year: z.coerce.number().optional(),
  availability: z.boolean().optional(),
  lookingFor: z.array(z.string()).optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(12),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type StudentProfileInput = z.infer<typeof studentProfileSchema>
export type RecruiterProfileInput = z.infer<typeof recruiterProfileSchema>
export type ProjectInput = z.infer<typeof projectSchema>
export type IdeaInput = z.infer<typeof ideaSchema>
export type CollaborationRequestInput = z.infer<typeof collaborationRequestSchema>
export type OutreachInput = z.infer<typeof outreachSchema>
export type ReportInput = z.infer<typeof reportSchema>
export type SearchStudentsInput = z.infer<typeof searchStudentsSchema>
