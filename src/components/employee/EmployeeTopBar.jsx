import Avatar from '../common/Avatar'
import Icon from '../common/Icon'

export default function EmployeeTopBar({ user, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-6">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Icon name="menu" />
        </button>

        <div className="relative mx-auto w-full max-w-xl">
          <Icon
            name="search"
            size="sm"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            placeholder="Search for courses, lessons, topics..."
            className="h-10 w-full rounded-xl border border-transparent bg-slate-100 pr-4 pl-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20"
            // INTEGRATION: connect search to courses API later
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
            aria-label="Notifications"
            // INTEGRATION: open notifications panel when API is ready
          >
            <Icon name="bell" />
            {user.notificationCount > 0 ? (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
                {user.notificationCount}
              </span>
            ) : null}
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            <Avatar initials={user.initials} />
            <div className="hidden md:block">
              <p className="text-sm font-medium text-slate-800">{user.name}</p>
            </div>
            <Icon name="chevronDown" size="sm" className="text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  )
}
