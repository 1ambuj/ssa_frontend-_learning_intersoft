import { Link } from 'react-router-dom'
import EmptyState from '../../components/common/EmptyState'
import StatCard from '../../components/common/StatCard'
import CourseCard from '../../components/employee/CourseCard'
import HeroBanner from '../../components/employee/HeroBanner'
import {
  dashboardStats,
  heroBanner,
  popularCourses,
} from '../../data/mock/dashboard'
import { currentUser } from '../../data/mock/user'

export default function EmployeeDashboard() {
  const firstName = currentUser.name.split(' ')[0]

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Welcome back, {firstName}! 👋
        </h1>
        <p className="mt-1 text-sm text-slate-500 sm:text-base">
          Keep learning, keep growing. You&apos;re doing great!
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            helper={stat.helper}
            icon={stat.icon}
            tone={stat.tone}
            valueClassName={stat.valueClassName}
          />
        ))}
      </section>

      <HeroBanner
        badge={heroBanner.badge}
        title={heroBanner.title}
        description={heroBanner.description}
        ctaLabel={heroBanner.ctaLabel}
        ctaPath={heroBanner.ctaPath}
      />

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Popular Courses</h2>
          <Link
            to="/employee/courses"
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            View all
          </Link>
        </div>

        {popularCourses.length === 0 ? (
          <EmptyState
            title="No courses yet"
            description="Popular courses will appear here once they are published."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {popularCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
