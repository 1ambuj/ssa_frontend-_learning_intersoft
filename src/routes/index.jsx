import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import AdminLayout from '../layouts/AdminLayout'
import EmployeeLayout from '../layouts/EmployeeLayout'
import CourseCategoriesPage from '../pages/admin/CourseCategoriesPage'
import CourseSubCategoriesPage from '../pages/admin/CourseSubCategoriesPage'
import EmployeeCategoriesPage from '../pages/admin/EmployeeCategoriesPage'
import LoginPage from '../pages/auth/Login'
import EmployeeDashboard from '../pages/employee/Dashboard'
import PlaceholderPage from '../pages/employee/PlaceholderPage'
import { useAuth } from '../context/AuthContext'

function HomeRedirect() {
  const { isAuthenticated, user, bootstrapping } = useAuth()

  if (bootstrapping) return null

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (user?.role === 'admin') {
    return <Navigate to="/admin/course-categories" replace />
  }

  return <Navigate to="/employee/dashboard" replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<HomeRedirect />} />

      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="course-categories" replace />} />
          <Route path="course-categories" element={<CourseCategoriesPage />} />
          <Route path="course-subcategories" element={<CourseSubCategoriesPage />} />
          <Route path="employee-categories" element={<EmployeeCategoriesPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['employee', 'admin']} />}>
        <Route path="/employee" element={<EmployeeLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<EmployeeDashboard />} />
          <Route
            path="my-learning"
            element={
              <PlaceholderPage
                title="My Learning"
                description="Track enrolled courses and continue where you left off. Coming next."
              />
            }
          />
          <Route
            path="courses"
            element={
              <PlaceholderPage
                title="Courses"
                description="Browse and enroll in available courses. Coming next."
              />
            }
          />
          <Route
            path="courses/:courseId"
            element={
              <PlaceholderPage
                title="Course Details"
                description="Course modules and lessons will live here."
              />
            }
          />
          <Route
            path="certificates"
            element={
              <PlaceholderPage
                title="Certificates"
                description="Earned certificates will be listed here."
              />
            }
          />
          <Route
            path="assignments"
            element={
              <PlaceholderPage
                title="Assignments"
                description="Upcoming assignments and due dates will appear here."
              />
            }
          />
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <PlaceholderPage
            title="Page not found"
            description="The page you are looking for does not exist."
          />
        }
      />
    </Routes>
  )
}
