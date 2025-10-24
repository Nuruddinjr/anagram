export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Overview</h2>
        <p className="text-sm text-gray-500">Quick insights into your hiring pipeline.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card"><div className="card-body"><div className="text-sm text-gray-500">Open Jobs</div><div className="text-2xl font-semibold">4</div></div></div>
        <div className="card"><div className="card-body"><div className="text-sm text-gray-500">Active Candidates</div><div className="text-2xl font-semibold">23</div></div></div>
        <div className="card"><div className="card-body"><div className="text-sm text-gray-500">Interviews This Week</div><div className="text-2xl font-semibold">8</div></div></div>
        <div className="card"><div className="card-body"><div className="text-sm text-gray-500">Offers Outstanding</div><div className="text-2xl font-semibold">2</div></div></div>
      </div>
    </div>
  )
}
