import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useAtsStore } from '../store/ats'

export default function Candidates() {
  const [query, setQuery] = useState('')
  const candidates = useAtsStore((s) => s.candidates)
  const applications = useAtsStore((s) => s.applications)

  const candidateToStage = useMemo(() => {
    const map = new Map<string, string>()
    for (const a of applications) {
      map.set(a.candidateId, a.stage)
    }
    return map
  }, [applications])

  const filtered = candidates.filter((c) => {
    const hay = `${c.name} ${c.email} ${c.location ?? ''} ${c.resumeText ?? ''}`.toLowerCase()
    return hay.includes(query.toLowerCase())
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Candidates</h2>
          <p className="text-sm text-gray-500">Browse and manage applicants.</p>
        </div>
        <div className="flex gap-2">
          <input
            className="border border-gray-200 rounded-md px-3 py-2 text-sm"
            placeholder="Search candidates"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="bg-secondary text-white px-3 py-2 rounded-md text-sm">Add Candidate</button>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <table className="w-full text-left text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="py-2">
                    <Link className="text-primary" to={`/candidates/${c.id}`}>{c.name}</Link>
                  </td>
                  <td className="py-2">{c.email}</td>
                  <td className="py-2">
                    <span className="badge badge-info">{candidateToStage.get(c.id) ?? 'N/A'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
