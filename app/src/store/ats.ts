import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { AtsState, Job, Candidate, Application, Stage } from '../types'
import { createSeed } from '../seed'
import { generateId } from '../utils/id'

interface AtsStore extends AtsState {
  // Jobs
  addJob: (input: Omit<Job, 'id' | 'createdAt'>) => Job
  updateJob: (id: string, updates: Partial<Omit<Job, 'id' | 'createdAt'>>) => void

  // Candidates
  addCandidate: (input: Omit<Candidate, 'id' | 'createdAt'>) => Candidate
  updateCandidate: (id: string, updates: Partial<Omit<Candidate, 'id' | 'createdAt'>>) => void

  // Applications
  addApplication: (candidateId: string, jobId: string) => Application
  moveApplicationStage: (applicationId: string, stage: Stage) => void
  addNoteToApplication: (applicationId: string, note: string) => void
}

const initial = createSeed()

export const useAtsStore = create<AtsStore>()(
  persist(
    (set) => ({
      ...initial,

      // Jobs
      addJob: (input) => {
        const job: Job = {
          id: generateId('job'),
          createdAt: Date.now(),
          ...input,
        }
        set((s) => ({ jobs: [job, ...s.jobs] }))
        return job
      },
      updateJob: (id, updates) => {
        set((s) => ({ jobs: s.jobs.map((j) => (j.id === id ? { ...j, ...updates } : j)) }))
      },

      // Candidates
      addCandidate: (input) => {
        const candidate: Candidate = {
          id: generateId('cand'),
          createdAt: Date.now(),
          ...input,
        }
        set((s) => ({ candidates: [candidate, ...s.candidates] }))
        return candidate
      },
      updateCandidate: (id, updates) => {
        set((s) => ({ candidates: s.candidates.map((c) => (c.id === id ? { ...c, ...updates } : c)) }))
      },

      // Applications
      addApplication: (candidateId, jobId) => {
        const app: Application = {
          id: generateId('app'),
          candidateId,
          jobId,
          stage: 'Applied',
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
        set((s) => ({ applications: [app, ...s.applications] }))
        return app
      },
      moveApplicationStage: (applicationId, stage) => {
        set((s) => ({
          applications: s.applications.map((a) =>
            a.id === applicationId ? { ...a, stage, updatedAt: Date.now() } : a,
          ),
        }))
      },
      addNoteToApplication: (applicationId, note) => {
        set((s) => ({
          applications: s.applications.map((a) =>
            a.id === applicationId ? { ...a, notes: [a.notes, note].filter(Boolean).join('\n'), updatedAt: Date.now() } : a,
          ),
        }))
      },
    }),
    {
      name: 'ats-state',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // migrate could be implemented for future versions
    },
  ),
)

export const selectors = {
  jobById: (id: string) => (state: AtsStore) => state.jobs.find((j) => j.id === id),
  candidateById: (id: string) => (state: AtsStore) => state.candidates.find((c) => c.id === id),
  applicationsForJob: (jobId: string) => (state: AtsStore) => state.applications.filter((a) => a.jobId === jobId),
  applicationsForCandidate: (candidateId: string) => (state: AtsStore) => state.applications.filter((a) => a.candidateId === candidateId),
}
