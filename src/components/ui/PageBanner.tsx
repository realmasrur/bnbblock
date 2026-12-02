import type { ReactNode } from 'react';

export function PageBanner({ title, text, image, alt, children }: { title: string; text: string; image: string; alt: string; children?: ReactNode }) {
  return (
    <section className="animate-enter mb-6 flex items-center justify-between gap-4 overflow-hidden rounded-card border border-line bg-white p-5 shadow-soft sm:p-8">
      <div className="min-w-0 flex-1">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted sm:text-base">{text}</p>
        {children && <div className="mt-4">{children}</div>}
      </div>
      <img src={image} alt={alt} className="animate-float h-28 w-auto shrink-0 sm:h-44" />
    </section>
  );
}
