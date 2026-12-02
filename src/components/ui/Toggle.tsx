import { useId } from 'react';
import type { LucideIcon } from 'lucide-react';

interface Props {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
  icon: LucideIcon;
}

export function Toggle({ checked, onChange, label, description, icon: Icon }: Props) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <Icon size={20} className="mt-0.5 shrink-0 text-muted" aria-hidden />
      <div className="min-w-0 flex-1">
        <div id={id} className="text-sm font-medium">{label}</div>
        {description && <div className="text-xs leading-5 text-muted">{description}</div>}
      </div>
      <button
        type="button" role="switch" aria-checked={checked} aria-labelledby={id}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${checked ? 'bg-brand' : 'bg-gray-300'}`}
      >
        <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-300 ease-spring ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  );
}
