export type WorkshopStat = {
  label: string
  value: string
}

export type LearningOutcome = {
  title: string
  description: string
}

export type FaqItem = {
  question: string
  answer: string
}

export const workshop = {
  title: 'AI & Robotics Summer Workshop',
  subtitle:
    'A playful, project-based online workshop where children learn to build smart machines, explore coding logic, and create beginner-friendly AI experiments in a guided studio format.',
  description:
    'Inspired by Kidrove’s bright, family-friendly event pages, this workshop blends structure with excitement. Children work in small mentor-led groups, build mini robotics concepts at home, and learn how AI helps machines sense, decide, and respond.',
  fee: '₹2,999',
  ageGroup: '8–14 Years',
  duration: '4 Weeks',
  mode: 'Online',
  startDate: '15 July 2026',
  schedule: 'Saturdays and Sundays, 11:00 AM to 12:30 PM IST',
}

export const heroStats: WorkshopStat[] = [
  { label: 'Age Group', value: workshop.ageGroup },
  { label: 'Duration', value: workshop.duration },
  { label: 'Mode', value: workshop.mode },
  { label: 'Fee', value: workshop.fee },
]

export const learningOutcomes: LearningOutcome[] = [
  {
    title: 'Build robotics confidence',
    description:
      'Understand sensors, motors, simple circuits, and the core building blocks behind beginner robots.',
  },
  {
    title: 'Think like an inventor',
    description:
      'Break large problems into tiny logic steps and use creative iteration to improve each prototype.',
  },
  {
    title: 'Explore AI in simple terms',
    description:
      'Learn how machines can recognize patterns, make predictions, and react to different inputs.',
  },
  {
    title: 'Create guided mini-projects',
    description:
      'Finish a set of hands-on activities that combine coding, design thinking, and robotics play.',
  },
  {
    title: 'Present ideas clearly',
    description:
      'Share project decisions, explain outcomes, and build confidence communicating technical concepts.',
  },
]

export const workshopHighlights: WorkshopStat[] = [
  { label: 'Live mentor sessions', value: '2 each week' },
  { label: 'Project challenges', value: '4 themed builds' },
  { label: 'Parent-friendly recaps', value: 'Weekly summary' },
  { label: 'Certificate', value: 'Included' },
]

export const faqItems: FaqItem[] = [
  {
    question: 'Does my child need prior coding or robotics experience?',
    answer:
      'No prior experience is required. The workshop starts with beginner-friendly concepts and gradually moves into more confident project work.',
  },
  {
    question: 'What materials are needed for the online sessions?',
    answer:
      'Students need a laptop or tablet with internet access plus a few simple household materials for guided build activities. A material checklist is shared before the first class.',
  },
  {
    question: 'Will recordings or support be available after class?',
    answer:
      'Yes. Families receive class summaries, activity prompts, and access to session support so children can revisit concepts between live classes.',
  },
]

export const submissionNote =
  'I approached this page as a compact product-style React build rather than a static mockup. The layout uses reusable TypeScript components, a Kidrove-inspired visual system, and Tailwind utilities for responsive spacing, cards, and calls to action. I focused on clarity for parents by keeping the workshop details, learning outcomes, FAQs, and registration flow easy to scan across desktop and mobile layouts. I also added client-side validation with clear inline errors plus a loading state to make the form feel realistic and usable. If I had more time, I would add animated section reveals, stronger accessibility testing, and a richer registration flow with backend submission, success analytics, and saved workshop data.'
