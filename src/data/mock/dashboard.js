export const dashboardStats = [
  {
    id: 'courses',
    label: 'My Courses',
    value: '1',
    helper: 'Enrolled',
    tone: 'purple',
    icon: 'book',
  },
  {
    id: 'certificates',
    label: 'Certificates',
    value: '0',
    helper: 'Earned',
    tone: 'amber',
    icon: 'award',
  },
  {
    id: 'status',
    label: 'Learning Status',
    value: 'Active',
    helper: 'Keep it up!',
    tone: 'green',
    icon: 'pulse',
    valueClassName: 'text-emerald-600',
  },
  {
    id: 'last-active',
    label: 'Last Active',
    value: 'Today',
    helper: '2h 15m',
    tone: 'blue',
    icon: 'clock',
  },
]

export const heroBanner = {
  badge: 'Accelerate your skills',
  title: 'Master Modern Tech & Engineering Skills',
  description:
    'Join our curated courses designed for programmers, software architects, and design engineers.',
  ctaLabel: 'Browse Courses',
  // INTEGRATION: wire to /employee/courses when courses API is ready
  ctaPath: '/employee/courses',
}

export const popularCourses = [
  {
    id: 'course-react',
    title: 'React Mastery: From Zero to Professional',
    category: 'Development',
    categoryTone: 'purple',
    instructor: 'Sarah Connor',
    lessonCount: 12,
    progress: 65,
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&h=360&fit=crop',
  },
  {
    id: 'course-ts',
    title: 'TypeScript Deep Dive for Modern Apps',
    category: 'Advanced',
    categoryTone: 'blue',
    instructor: 'John Doe',
    lessonCount: 18,
    progress: 40,
    thumbnail:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=640&h=360&fit=crop',
  },
  {
    id: 'course-design',
    title: 'UI/UX Design Systems for Product Teams',
    category: 'Design',
    categoryTone: 'pink',
    instructor: 'Jane Smith',
    lessonCount: 10,
    progress: 20,
    thumbnail:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&h=360&fit=crop',
  },
]
