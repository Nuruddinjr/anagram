import type { AtsState, Job, Candidate, Application, Stage } from './types'
import { generateId } from './utils/id'

function now() { return Date.now() }

export function createSeed(): AtsState {
  const jobs: Job[] = [
    {
      id: generateId('job'),
      title: 'Senior Frontend Engineer',
      department: 'Engineering',
      location: 'Remote',
      status: 'Open',
      description: 'Lead frontend initiatives using React and TypeScript. Collaborate closely with Design and Product to build delightful UX.',
      createdAt: now(),
    },
    {
      id: generateId('job'),
      title: 'Product Manager',
      department: 'Product',
      location: 'New York, NY',
      status: 'Open',
      description: 'Own roadmap and execution for core ATS experience. Work cross-functionally to deliver impact.',
      createdAt: now(),
    },
    {
      id: generateId('job'),
      title: 'Recruiter',
      department: 'People',
      location: 'San Francisco, CA',
      status: 'Open',
      description: 'Drive recruiting process end-to-end and partner with hiring managers.',
      createdAt: now(),
    },
  ]

  const candidates: Candidate[] = [
    { id: generateId('cand'), name: 'Alex Johnson', email: 'alex@example.com', location: 'Remote', resumeText: 'Experienced Frontend Engineer with 7 years in React, TypeScript.', createdAt: now() },
    { id: generateId('cand'), name: 'Priya Singh', email: 'priya@example.com', location: 'NYC', resumeText: 'Product leader with strong execution and user research background.', createdAt: now() },
    { id: generateId('cand'), name: 'Diego Martinez', email: 'diego@example.com', location: 'Remote', resumeText: 'Full-stack developer with Node.js and React experience.', createdAt: now() },
    { id: generateId('cand'), name: 'Emily Chen', email: 'emily@example.com', location: 'SF Bay Area', resumeText: 'Recruiter with 5 years scaling startups.', createdAt: now() },
  ]

  const applications: Application[] = []

  // Link initial candidates to jobs with staggered stages
  const link = (
    candidateIdx: number,
    jobIdx: number,
    stage: Stage,
  ) => {
    applications.push({
      id: generateId('app'),
      candidateId: candidates[candidateIdx].id,
      jobId: jobs[jobIdx].id,
      stage,
      createdAt: now(),
      updatedAt: now(),
    })
  }

  link(0, 0, 'Screening')
  link(1, 1, 'Interview')
  link(2, 0, 'Applied')
  link(3, 2, 'Applied')

  return { jobs, candidates, applications }
}
