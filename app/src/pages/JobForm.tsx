import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAtsStore } from '../store/ats'

export default function JobForm() {
  const addJob = useAtsStore((s) => s.addJob)
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('')
  const [location, setLocation] = useState('')
  const [status, setStatus] = useState<'Open' | 'Closed'>('Open')
  const [description, setDescription] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const job = addJob({ title, department, location, status, description })
    navigate(`/jobs/${job.id}`)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Create Job</h2>
      <form onSubmit={onSubmit} className="card">
        <div className="card-body space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Title</label>
              <input className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Department</label>
              <input className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm" value={department} onChange={(e) => setDepartment(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Location</label>
              <input className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm" value={location} onChange={(e) => setLocation(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Status</label>
              <select className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value as 'Open' | 'Closed')}>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Description</label>
            <textarea className="w-full border border-gray-200 rounded-md p-2 text-sm" rows={8} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md text-sm">Create</button>
          </div>
        </div>
      </form>
    </div>
  )
}
