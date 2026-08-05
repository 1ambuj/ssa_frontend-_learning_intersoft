import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import EmployeeSidebar from '../components/employee/EmployeeSidebar'
import EmployeeTopBar from '../components/employee/EmployeeTopBar'
import { useAuth } from '../context/AuthContext'

export default function EmployeeLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useAuth()

  const displayUser = {
    name: user?.name || user?.email || 'Employee',
    initials: user?.initials || 'EM',
    role: user?.role || 'employee',
    notificationCount: user?.notificationCount || 0,
  }

  return (
    <div className="flex min-h-full bg-surface">
      <EmployeeSidebar
        user={displayUser}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <EmployeeTopBar
          user={displayUser}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto px-4 py-6 lg:px-6">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
