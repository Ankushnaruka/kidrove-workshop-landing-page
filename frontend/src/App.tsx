import type { ReactNode } from 'react'

import { FaqAccordion } from './components/FaqAccordion'
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  MonitorIcon,
  RobotIcon,
  SparklesIcon,
} from './components/Icons'
import { RegistrationForm } from './components/RegistrationForm'
import { SectionHeading } from './components/SectionHeading'
import { WorkshopNavbar } from './components/WorkshopNavbar'
import {
  faqItems,
  heroStats,
  learningOutcomes,
  workshop,
  workshopHighlights,
} from './data/workshop'

const workshopDetails = [
  {
    label: 'Age group',
    value: workshop.ageGroup,
    icon: <SparklesIcon className="h-6 w-6 text-brand-teal" />,
  },
  {
    label: 'Duration',
    value: workshop.duration,
    icon: <ClockIcon className="h-6 w-6 text-brand-teal" />,
  },
  {
    label: 'Mode',
    value: workshop.mode,
    icon: <MonitorIcon className="h-6 w-6 text-brand-teal" />,
  },
  {
    label: 'Fee',
    value: workshop.fee,
    icon: <CheckCircleIcon className="h-6 w-6 text-brand-teal" />,
  },
  {
    label: 'Start date',
    value: workshop.startDate,
    icon: <CalendarIcon className="h-6 w-6 text-brand-teal" />,
  },
]

function App() {
  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <WorkshopNavbar />

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top_left,_rgba(23,183,173,0.22),_transparent_40%),radial-gradient(circle_at_top_right,_rgba(244,114,182,0.16),_transparent_28%),linear-gradient(180deg,_#ffffff_0%,_#f8fbfd_68%,_#f8fafc_100%)]" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_30rem] lg:px-8 lg:pb-24 lg:pt-20">
            <div className="max-w-3xl space-y-8">
              <div className="flex flex-wrap gap-3">
                <Tag tone="teal">courses-camps-workshops</Tag>
                <Tag tone="outline">Online</Tag>
                <Tag tone="outline">Summer 2026</Tag>
                <Tag tone="soft">Published</Tag>
              </div>

              <div className="space-y-6">
                <p className="text-sm font-bold uppercase tracking-[0.32em] text-brand-teal">
                  STEM for curious kids
                </p>
                <h1 className="max-w-4xl text-5xl font-black tracking-[-0.06em] text-slate-900 sm:text-6xl lg:text-7xl">
                  {workshop.title}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                  {workshop.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#register"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-coral px-7 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-coral-strong hover:shadow-[0_22px_40px_rgba(249,115,22,0.28)]"
                >
                  Enroll Now
                  <ArrowRightIcon className="h-5 w-5" />
                </a>
                <p className="text-sm font-semibold text-slate-500">
                  Seats fill fast. Parent onboarding starts the week before{' '}
                  {workshop.startDate}.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.75rem] border border-white/70 bg-white/90 p-5 shadow-[0_24px_50px_rgba(15,23,42,0.08)] backdrop-blur"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {stat.label}
                    </p>
                    <p className="mt-3 text-2xl font-black tracking-[-0.04em] text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <HeroVisual />
          </div>
        </section>

        <section
          id="overview"
          className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:px-8 lg:py-12"
        >
          <div className="space-y-8">
            <section className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_24px_64px_rgba(15,23,42,0.08)] sm:p-8">
              <SectionHeading
                eyebrow="Workshop Details"
                title="Program snapshot"
                description={workshop.description}
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {workshopDetails.map((detail) => (
                  <InfoCard key={detail.label} icon={detail.icon} label={detail.label}>
                    {detail.value}
                  </InfoCard>
                ))}
              </div>

              <div className="mt-8 rounded-[1.75rem] bg-[linear-gradient(135deg,_#0f766e_0%,_#17b7ad_45%,_#76d8ce_100%)] p-6 text-white shadow-[0_24px_60px_rgba(15,118,110,0.24)] sm:p-7">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-3">
                    <p className="text-sm font-bold uppercase tracking-[0.26em] text-white/75">
                      Weekly schedule
                    </p>
                    <h3 className="text-3xl font-black tracking-[-0.04em]">
                      Live learning with hands-on home activities
                    </h3>
                    <p className="max-w-2xl text-base leading-7 text-white/85">
                      {workshop.schedule}. Each week mixes live concept teaching,
                      guided build time, and a take-home challenge children can
                      proudly share.
                    </p>
                  </div>
                  <a
                    href="#register"
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-6 py-3.5 text-base font-bold text-brand-teal transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    Reserve a spot
                  </a>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_24px_64px_rgba(15,23,42,0.08)] sm:p-8">
              <SectionHeading
                eyebrow="Learning Outcomes"
                title="What your child will learn"
                description="The curriculum balances imagination, practical making, and beginner AI understanding so children leave with both confidence and concrete project experience."
              />

              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {learningOutcomes.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.5rem] border border-slate-200 bg-slate-50/80 p-5 transition hover:-translate-y-1 hover:shadow-[0_22px_40px_rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-teal/12 text-brand-teal">
                        <CheckCircleIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-base leading-7 text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_24px_64px_rgba(15,23,42,0.08)] sm:p-8">
              <SectionHeading
                eyebrow="Workshop Experience"
                title="Why families will like this format"
                description="The session design follows Kidrove’s approachable event style: clear structure, parent visibility, and fun-first presentation with meaningful skill building."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {workshopHighlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-[1.5rem] border border-slate-200 p-5"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {highlight.label}
                    </p>
                    <p className="mt-3 text-2xl font-black tracking-[-0.04em] text-slate-900">
                      {highlight.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="faq" className="space-y-6">
              <SectionHeading
                eyebrow="FAQ"
                title="Questions parents usually ask"
                description="A simple accordion keeps practical information easy to scan on both desktop and mobile."
              />
              <FaqAccordion items={faqItems} />
            </section>

            <ClosingHeroSection />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_64px_rgba(15,23,42,0.08)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal/12 text-brand-teal">
                  <RobotIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
                    Book this workshop
                  </p>
                  <h2 className="text-2xl font-black tracking-[-0.04em] text-slate-900">
                    Quick details
                  </h2>
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-5 text-amber-900">
                <p className="font-bold">Before you enroll</p>
                <p className="mt-2 text-sm leading-6 text-amber-800">
                  This is an online mentor-led workshop. Families will receive
                  login details, a materials checklist, and weekly recap mails.
                </p>
              </div>

              <div className="mt-6 space-y-4">
                {workshopDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3.5"
                  >
                    <span className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {detail.label}
                    </span>
                    <span className="text-base font-bold text-slate-900">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#register"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-coral px-6 py-4 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-coral-strong hover:shadow-[0_20px_34px_rgba(249,115,22,0.3)]"
              >
                Enroll your child
              </a>
            </div>

            <div id="register">
              <RegistrationForm />
            </div>
          </aside>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 Kidrove workshop assignment demo. Built with React, TypeScript, and Tailwind CSS.</p>
          <p>Designed to be responsive, approachable, and parent-friendly.</p>
        </div>
      </footer>
    </div>
  )
}

type TagProps = {
  children: ReactNode
  tone: 'teal' | 'outline' | 'soft'
}

function Tag({ children, tone }: TagProps) {
  const className =
    tone === 'teal'
      ? 'bg-brand-teal text-white border-brand-teal'
      : tone === 'soft'
        ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
        : 'bg-white text-slate-700 border-slate-200'

  return (
    <span
      className={`inline-flex rounded-full border px-4 py-2 text-sm font-bold ${className}`}
    >
      {children}
    </span>
  )
}

type InfoCardProps = {
  icon: ReactNode
  label: string
  children: ReactNode
}

function InfoCard({ icon, label, children }: InfoCardProps) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50/80 p-5 transition hover:-translate-y-1 hover:shadow-[0_22px_40px_rgba(15,23,42,0.08)]">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-teal/12">
          {icon}
        </span>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            {label}
          </p>
          <p className="mt-3 text-xl font-black tracking-[-0.03em] text-slate-900">
            {children}
          </p>
        </div>
      </div>
    </div>
  )
}

function HeroVisual() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute left-6 top-8 hidden rounded-full bg-brand-pink/90 px-5 py-3 text-sm font-bold text-white shadow-[0_20px_40px_rgba(244,114,182,0.25)] sm:block">
        AI concepts made playful
      </div>
      <div className="absolute bottom-10 right-2 hidden rounded-full bg-brand-sun px-5 py-3 text-sm font-bold text-slate-900 shadow-[0_20px_40px_rgba(255,200,87,0.28)] sm:block">
        Weekend live sessions
      </div>

      <div className="relative w-full overflow-hidden rounded-[2.5rem] border border-white/80 bg-[linear-gradient(145deg,_rgba(255,255,255,0.95)_0%,_rgba(237,252,250,0.96)_48%,_rgba(255,240,247,0.94)_100%)] p-6 shadow-[0_30px_80px_rgba(15,23,42,0.14)] sm:p-8">
        <div className="absolute -right-14 top-10 h-40 w-40 rounded-full bg-brand-pink/20 blur-3xl" />
        <div className="absolute -left-14 bottom-0 h-40 w-40 rounded-full bg-brand-teal/20 blur-3xl" />

        <div className="relative rounded-[2rem] bg-slate-900 p-6 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
              Live cohort
            </span>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              Starting soon
            </span>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
            <div className="space-y-5">
              <p className="text-sm font-bold uppercase tracking-[0.26em] text-brand-sky">
                Maker Lab
              </p>
              <h2 className="text-3xl font-black tracking-[-0.04em] text-white">
                Code, test, build, repeat
              </h2>
              <p className="text-base leading-7 text-slate-300">
                Kids learn the logic behind bots through guided AI stories,
                virtual demos, and tangible maker prompts they can try at home.
              </p>
            </div>

            <div className="relative min-h-[22rem] rounded-[2rem] bg-[linear-gradient(180deg,_#0f172a_0%,_#111827_100%)] p-6">
              <div className="flex min-h-[19rem] flex-col items-center justify-between gap-6">
                <div className="flex h-44 w-44 items-center justify-center rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.3),_rgba(255,255,255,0.06)_48%,_rgba(255,255,255,0.04)_100%)] shadow-[0_30px_60px_rgba(23,183,173,0.16)]">
                <div className="relative h-28 w-28 rounded-[1.75rem] bg-brand-teal shadow-[0_24px_50px_rgba(23,183,173,0.28)]">
                  <div className="absolute left-1/2 top-0 h-8 w-1.5 -translate-x-1/2 -translate-y-4 rounded-full bg-brand-sun" />
                  <div className="absolute left-1/2 top-3 h-4 w-4 -translate-x-1/2 rounded-full bg-brand-sun shadow-[0_0_18px_rgba(255,200,87,0.85)]" />
                  <div className="absolute left-5 top-7 h-5 w-5 rounded-full bg-slate-900">
                    <div className="absolute inset-[0.32rem] rounded-full bg-white" />
                  </div>
                  <div className="absolute right-5 top-7 h-5 w-5 rounded-full bg-slate-900">
                    <div className="absolute inset-[0.32rem] rounded-full bg-white" />
                  </div>
                  <div className="absolute left-1/2 top-[3.8rem] h-2 w-11 -translate-x-1/2 rounded-full bg-slate-900" />
                  <div className="absolute -left-3 top-8 h-10 w-3 rounded-l-full bg-brand-pink" />
                  <div className="absolute -right-3 top-8 h-10 w-3 rounded-r-full bg-brand-sky" />
                  <div className="absolute left-5 top-full h-10 w-3 rounded-b-full bg-brand-violet" />
                  <div className="absolute right-5 top-full h-10 w-3 rounded-b-full bg-brand-sun" />
                </div>
                </div>

                <div className="grid w-full gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-pink">
                      AI skill
                    </p>
                    <p className="mt-2 text-lg font-black text-white">Pattern spotting</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-sun">
                      Robotics skill
                    </p>
                    <p className="mt-2 text-lg font-black text-white">Sensor logic</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <MiniMetric value="4" label="weekly themes" />
                    <MiniMetric value="12+" label="guided tasks" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ClosingHeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,_#0f172a_0%,_#102c54_40%,_#0f766e_100%)] p-7 text-white shadow-[0_28px_80px_rgba(15,23,42,0.18)] sm:p-8 lg:p-10">
      <div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-brand-pink/25 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-brand-sun/20 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_18rem] lg:items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-white/80">
              Build season
            </span>
            <span className="inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-emerald-100">
              Parent-ready format
            </span>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-brand-sun">
              New hero section
            </p>
            <h2 className="max-w-3xl text-4xl font-black tracking-[-0.05em] sm:text-5xl">
              Turn screen time into robot-building time.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-200">
              A lively online workshop where kids explore AI ideas, build maker
              confidence, and finish each weekend with something exciting to
              show at home.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-white/12 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Live starts
              </p>
              <p className="mt-2 text-xl font-black">{workshop.startDate}</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/12 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Format
              </p>
              <p className="mt-2 text-xl font-black">{workshop.mode}</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/12 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Best for
              </p>
              <p className="mt-2 text-xl font-black">{workshop.ageGroup}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-sun px-7 py-4 text-base font-bold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(255,200,87,0.28)]"
            >
              Reserve a seat
              <ArrowRightIcon className="h-5 w-5" />
            </a>
            <p className="text-sm font-semibold text-slate-200/90">
              Small mentor-led batches with guided activities each week.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 rounded-[2rem] bg-white/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/10 p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-sun text-slate-900">
                <RobotIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">
                  Workshop flow
                </p>
                <p className="text-lg font-black text-white">From curiosity to creation</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-slate-950/20 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-sky">
                  Week 1
                </p>
                <p className="mt-1 text-base font-bold text-white">Meet sensors and signals</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/20 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-pink">
                  Week 2-3
                </p>
                <p className="mt-1 text-base font-bold text-white">Train logic with playful AI tasks</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/20 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-sun">
                  Week 4
                </p>
                <p className="mt-1 text-base font-bold text-white">Showcase a mini smart-machine idea</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MiniMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3">
      <p className="text-2xl font-black tracking-[-0.03em] text-white">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
        {label}
      </p>
    </div>
  )
}

export default App
