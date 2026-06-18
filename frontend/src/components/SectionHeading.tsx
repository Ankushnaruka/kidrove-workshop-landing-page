import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  children,
}: SectionHeadingProps) {
  return (
    <div className="space-y-4">
      {eyebrow ? (
        <p className="text-sm font-bold uppercase tracking-[0.26em] text-brand-teal">
          {eyebrow}
        </p>
      ) : null}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-black tracking-[-0.04em] text-slate-900 md:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="text-base leading-8 text-slate-600 md:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </div>
  )
}
