const sizeMap = {
  sm: 16,
  md: 20,
  lg: 24,
}

function IconBase({ children, size = 'md', className = '', strokeWidth = 1.75 }) {
  const pixels = sizeMap[size] ?? size

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={pixels}
      height={pixels}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const icons = {
  home: (props) => (
    <IconBase {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </IconBase>
  ),
  bookOpen: (props) => (
    <IconBase {...props}>
      <path d="M12 7a4 4 0 0 0-4-4H4v14h5a3 3 0 0 1 3 3" />
      <path d="M12 7a4 4 0 0 1 4-4h4v14h-5a3 3 0 0 0-3 3" />
    </IconBase>
  ),
  book: (props) => (
    <IconBase {...props}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </IconBase>
  ),
  folders: (props) => (
    <IconBase {...props}>
      <path d="M4 7h5l2 2h9v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" />
      <path d="M4 7V5a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v2" />
    </IconBase>
  ),
  award: (props) => (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 13 7 21l5-3 5 3-1.5-8" />
    </IconBase>
  ),
  clipboard: (props) => (
    <IconBase {...props}>
      <rect x="7" y="4" width="10" height="16" rx="2" />
      <path d="M9 4V3h6v1" />
      <path d="M9 10h6M9 14h4" />
    </IconBase>
  ),
  search: (props) => (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </IconBase>
  ),
  bell: (props) => (
    <IconBase {...props}>
      <path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </IconBase>
  ),
  menu: (props) => (
    <IconBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconBase>
  ),
  close: (props) => (
    <IconBase {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </IconBase>
  ),
  chevronDown: (props) => (
    <IconBase {...props}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  ),
  arrowRight: (props) => (
    <IconBase {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </IconBase>
  ),
  clock: (props) => (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  ),
  pulse: (props) => (
    <IconBase {...props}>
      <path d="M3 12h4l2-5 4 10 2-5h6" />
    </IconBase>
  ),
  play: (props) => (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="currentColor" stroke="none" />
    </IconBase>
  ),
  graduationCap: (props) => (
    <IconBase {...props}>
      <path d="m2 9 10-5 10 5-10 5L2 9z" />
      <path d="M6 11.5v4.5c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
      <path d="M22 9v6" />
    </IconBase>
  ),
  plus: (props) => (
    <IconBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </IconBase>
  ),
  edit: (props) => (
    <IconBase {...props}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </IconBase>
  ),
  trash: (props) => (
    <IconBase {...props}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
    </IconBase>
  ),
  logout: (props) => (
    <IconBase {...props}>
      <path d="M10 17l-5-5 5-5" />
      <path d="M5 12h11" />
      <path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
    </IconBase>
  ),
  users: (props) => (
    <IconBase {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </IconBase>
  ),
  tag: (props) => (
    <IconBase {...props}>
      <path d="M20.6 13.4 12.4 21.6a2 2 0 0 1-2.8 0L2 14V4h10l8.6 8.6a2 2 0 0 1 0 2.8z" />
      <circle cx="7.5" cy="8.5" r="1.5" />
    </IconBase>
  ),
  layers: (props) => (
    <IconBase {...props}>
      <path d="m12 2 10 6-10 6L2 8l10-6z" />
      <path d="m2 14 10 6 10-6" />
      <path d="m2 20 10 6 10-6" />
    </IconBase>
  ),
  shield: (props) => (
    <IconBase {...props}>
      <path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3z" />
    </IconBase>
  ),
}

export default function Icon({ name, ...props }) {
  const Component = icons[name]

  if (!Component) {
    return null
  }

  return <Component {...props} />
}
