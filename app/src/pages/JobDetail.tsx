import { useParams, Link } from 'react-router-dom'
import { useAtsStore, selectors } from '../store/ats'

export default function JobDetail() {
  const { jobId } = useParams()
  const job = useAtsStore(selectors.jobById(jobId!))
  const applications = useAtsStore((s) => s.applications.filter((a) => a.jobId === jobId))

  if (!job) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Job not found</h2>
          <Link to="/jobs" className="text-sm text-primary">Back to Jobs</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{job.title}</h2>
          <p className="text-sm text-gray-500">{job.department} • {job.location}</p>
        </div>
        <Link to="/jobs" className="text-sm text-primary">Back to Jobs</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <div className="card-body space-y-2">
            <h3 className="font-semibold">Description</h3>
            <p className="text-sm text-gray-700 whitespace-pre-line">{job.description}</p>
          </div>
        </div>
        <div className="card">
          <div className="card-body space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Meta</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li><span className="text-gray-500">Status:</span> {job.status}</li>
                <li><span className="text-gray-500">Posted:</span> {new Date(job.createdAt).toLocaleDateString()}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Applications</h3>
              <div className="text-sm text-gray-600">{applications.length} active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
