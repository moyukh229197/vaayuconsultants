import type { ReactNode } from 'react';

interface PageIntroProps {
  label: string;
  title: string;
  image: string;
  children: ReactNode;
}

export function PageIntro({ label, title, image, children }: PageIntroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-30 pb-12 text-white lg:pt-40 lg:pb-18">
      <img
        src={image}
        fetchPriority="high"
        alt=""
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover sm:w-3/4"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/80 to-ink/45 sm:via-ink/30 sm:to-ink/20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/75 to-transparent sm:from-25%" />
      <div className="site-wrap">
        <p className="eyebrow">{label}</p>
        <h1 className="mt-4 max-w-3xl font-sans text-4xl leading-[1.1] font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-slate-200 sm:text-lg">
          {children}
        </p>
      </div>
    </section>
  );
}
