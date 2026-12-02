import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';

const styles = {
  info: { icon: Info, box: 'border-line bg-surface', tint: 'text-muted' },
  warning: { icon: TriangleAlert, box: 'border-brand/50 bg-brand-soft', tint: 'text-warn' },
  error: { icon: CircleAlert, box: 'border-red-200 bg-red-50', tint: 'text-bad' },
  success: { icon: CircleCheck, box: 'border-green-200 bg-green-50', tint: 'text-ok' },
};

export function Alert({ tone = 'info', children, action }: { tone?: keyof typeof styles; children: ReactNode; action?: ReactNode }) {
  const s = styles[tone];
  return (
    <div role={tone === 'error' || tone === 'warning' ? 'alert' : 'note'} className={`flex flex-wrap items-center gap-3 rounded-field border p-3.5 text-sm ${s.box}`}>
      <s.icon size={20} className={`shrink-0 ${s.tint}`} aria-hidden />
      <div className="min-w-0 flex-1 basis-48 leading-6">{children}</div>
      {action}
    </div>
  );
}
