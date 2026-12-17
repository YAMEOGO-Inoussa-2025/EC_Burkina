import { ReactNode } from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ kicker, title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#F4F8FB] border-b border-slate-200/80 py-12 sm:py-16">
      <svg
        aria-hidden="true"
        viewBox="0 0 600 220"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-25"
        fill="none"
      >
        <path
          d="M140 0C260 40 360 120 600 180V0H140Z"
          fill="#0A9FE0"
          fillOpacity="0.18"
        />
        <path
          d="M280 0C380 45 480 110 590 190"
          stroke="#E31E24"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#0A9FE0] mb-2">{kicker}</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#3E5566] tracking-tight max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
