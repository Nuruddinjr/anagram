import { NavLink, Outlet } from 'react-router-dom'
import { useMemo } from 'react'
import { MagnifyingGlassIcon, BriefcaseIcon, UsersIcon, Squares2X2Icon, HomeIcon } from '@heroicons/react/24/outline'

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export default function Layout() {
  const navItems = useMemo(
    () => [
      { name: 'Dashboard', to: '/dashboard', icon: HomeIcon },
      { name: 'Jobs', to: '/jobs', icon: BriefcaseIcon },
      { name: 'Candidates', to: '/candidates', icon: UsersIcon },
      { name: 'Pipeline', to: '/pipeline', icon: Squares2X2Icon },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-background text-text flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-gray-200 bg-white">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <div className="h-9 w-9 rounded-md bg-primary/10 grid place-items-center text-primary font-bold">ATS</div>
          <span className="ml-3 text-lg font-semibold">Recruiter</span>
        </div>
        <nav className="p-3">
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full rounded-md border border-gray-200 pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <ul className="mt-4 space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    classNames(
                      'flex items-center rounded-md px-3 py-2 text-sm font-medium',
                      isActive ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-50',
                    )
                  }
                >
                  <item.icon className="h-5 w-5 mr-2" />
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold">Applicant Tracking System</h1>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-sm text-gray-500">v0.1.0</span>
            <div className="h-8 w-8 rounded-full bg-secondary/20 grid place-items-center text-secondary font-semibold">R</div>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="container-page">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
