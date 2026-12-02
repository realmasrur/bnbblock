import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export function Card({ title, icon: Icon, children, className = '' }: { title?: string; icon?: LucideIcon; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-card border border-line bg-white p-5 shadow-soft transition-shadow duration-300 ease-smooth hover:shadow-lift sm:p-6 ${className}`}>
      {title && (
        <h2 className="mb-5 flex items-center gap-2.5 text-lg font-semibold">
          {Icon && <Icon size={22} className="text-muted" aria-hidden />}
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
