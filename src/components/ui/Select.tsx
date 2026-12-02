import { ChevronDown, type LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: string;
  options: { value: string; label: string; disabled?: boolean }[];
  onChange: (v: string) => void;
  icon?: LucideIcon;
}

export function Select({ label, value, options, onChange, icon: Icon }: Props) {
  return (
    <label className="relative flex min-h-11 items-center rounded-field border border-line bg-white focus-within:ring-4 focus-within:ring-brand/25">
      <span className="sr-only">{label}</span>
      {Icon && <Icon size={18} className="pointer-events-none absolute left-3 text-muted" aria-hidden />}
      <select
        value={value} onChange={(e) => onChange(e.target.value)}
        className={`h-11 appearance-none bg-transparent pr-9 text-sm font-medium outline-none ${Icon ? 'pl-9' : 'pl-3'}`}
      >
        {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 text-muted" aria-hidden />
    </label>
  );
}
