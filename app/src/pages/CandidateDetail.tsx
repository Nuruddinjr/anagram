import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAtsStore } from '../store/ats'

export default function CandidateDetail() {
  const { candidateId } = useParams()
  const candidate = useAtsStore((s) => s.candidates.find((c) => c.id === candidateId))
  const applications = useAtsStore((s) => s.applications.filter((a) => a.candidateId === candidateId))
  const addNote = useAtsStore((s) => s.addNoteToApplication)
  const [note, setNote] = useState('')

  const currentStage = useMemo(() => applications[0]?.stage ?? 'N/A', [applications])

  if (!candidate) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Candidate not found</h2>
          <Link to="/candidates" className="text-sm text-primary">Back to Candidates</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{candidate.name}</h2>
          <p className="text-sm text-gray-500">{candidate.email} • {candidate.location ?? '—'}</p>
        </div>
        <Link to="/candidates" className="text-sm text-primary">Back to Candidates</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <div className="card-body space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Resume</h3>
              <div className="text-sm text-gray-700 whitespace-pre-line">{candidate.resumeText ?? 'Resume not provided.'}</div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Notes</h3>
              <div className="space-y-2">
                <textarea
                  className="w-full border border-gray-200 rounded-md p-2 text-sm"
                  rows={4}
                  placeholder="Interview notes..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
                <button
                  className="bg-primary text-white px-3 py-2 rounded-md text-sm"
                  onClick={() => {
                    if (applications[0] && note.trim()) {
                      addNote(applications[0].id, note.trim())
                      setNote('')
                    }
                  }}
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3 className="font-semibold mb-2">Details</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li><span className="text-gray-500">Stage:</span> {currentStage}</li>
              <li><span className="text-gray-500">Joined:</span> {new Date(candidate.createdAt).toLocaleDateString()}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
