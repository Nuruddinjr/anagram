export type Stage = 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Hired' | 'Rejected'

export interface Job {
  id: string
  title: string
  department: string
  location: string
  status: 'Open' | 'Closed'
  description: string
  createdAt: number
}

export interface Candidate {
  id: string
  name: string
  email: string
  phone?: string
  location?: string
  // URL or plain text resume placeholder
  resumeText?: string
  createdAt: number
}

export interface Application {
  id: string
  jobId: string
  candidateId: string
  stage: Stage
  notes?: string
  createdAt: number
  updatedAt: number
}

export interface AtsState {
  jobs: Job[]
  candidates: Candidate[]
  applications: Application[]
}
