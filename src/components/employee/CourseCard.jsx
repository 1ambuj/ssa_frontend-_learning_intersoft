import { Link } from 'react-router-dom'
import Badge from '../common/Badge'
import ProgressBar from '../common/ProgressBar'

export default function CourseCard({ course }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-video overflow-hidden bg-slate-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="space-y-3 p-4">
        <Badge tone={course.categoryTone}>{course.category}</Badge>

        <h3 className="line-clamp-2 text-base font-semibold text-slate-900">
          <Link
            to={`/employee/courses/${course.id}`}
            className="hover:text-primary-600"
          >
            {course.title}
          </Link>
        </h3>

        <p className="text-sm text-slate-500">
          {course.instructor} • {course.lessonCount} Lessons
        </p>

        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Progress</span>
            <span className="font-medium text-slate-700">{course.progress}%</span>
          </div>
          <ProgressBar value={course.progress} />
        </div>
      </div>
    </article>
  )
}
