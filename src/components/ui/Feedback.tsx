import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export const Skeleton = ({ className = '' }: { className?: string }) => (
  <div aria-hidden className={`animate-pulse rounded-lg bg-gray-100 ${className}`} />
);

export function EmptyState({ icon: Icon, title, text, action }: { icon: LucideIcon; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-card border border-dashed border-line px-6 py-12 text-center">
      <Icon size={28} className="mb-3 text-muted" aria-hidden />
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 mb-5 max-w-sm text-sm leading-6 text-muted">{text}</p>
      {action}
    </div>
  );
}
