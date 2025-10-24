import { Link } from 'react-router-dom'
import { useAtsStore } from '../store/ats'
import type { Job } from '../types'

export default function Jobs() {
  const jobs = useAtsStore((s) => s.jobs)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Jobs</h2>
          <p className="text-sm text-gray-500">Manage job postings and details.</p>
        </div>
        <Link className="bg-primary text-white px-3 py-2 rounded-md text-sm" to="/jobs/new">New Job</Link>
      </div>

      <div className="card">
        <div className="card-body">
          <table className="w-full text-left text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="py-2">Title</th>
                <th className="py-2">Department</th>
                <th className="py-2">Location</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {jobs.map((job: Job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="py-2">
                    <Link className="text-primary" to={`/jobs/${job.id}`}>{job.title}</Link>
                  </td>
                  <td className="py-2">{job.department}</td>
                  <td className="py-2">{job.location}</td>
                  <td className="py-2">
                    <span className="badge badge-info">{job.status}</span>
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
