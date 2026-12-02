import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { CheckCircle, CircleAlert, type LucideIcon } from 'lucide-react';

interface Base {
  label: string;
  icon: LucideIcon;
  helper?: string;
  error?: string;
  valid?: boolean;
  optional?: boolean;
}

const box = (error?: string, disabled?: boolean) =>
  `flex w-full rounded-field border px-3.5 transition-all duration-300 ease-smooth focus-within:ring-4 focus-within:ring-brand/25 ${
    error ? 'border-bad' : 'border-line focus-within:border-brand'
  } ${disabled ? 'bg-surface' : 'bg-white'}`;

function Shell({ id, label, optional, helper, error, extra, children }: Omit<Base, 'icon' | 'valid'> & { id: string; extra?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      <div className="mt-1.5 flex justify-between gap-3 text-xs leading-5">
        <div id={`${id}-msg`}>
          {error ? (
            <span role="alert" className="flex items-center gap-1.5 text-bad"><CircleAlert size={14} aria-hidden />{error}</span>
          ) : (
            <span className="text-muted">{helper}</span>
          )}
        </div>
        {extra}
      </div>
    </div>
  );
}

type InputProps = Base & InputHTMLAttributes<HTMLInputElement> & { suffix?: ReactNode };

export function Input({ label, icon: Icon, helper, error, valid, optional, suffix, className = '', ...rest }: InputProps) {
  const id = useId();
  return (
    <Shell id={id} label={label} helper={helper} error={error} optional={optional}>
      <div className={`${box(error, rest.disabled)} h-12 items-center gap-2.5`}>
        <Icon size={18} className="shrink-0 text-muted" aria-hidden />
        <input
          id={id}
          className={`min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-gray-400 focus-visible:outline-none disabled:text-muted sm:text-sm ${className}`}
          aria-invalid={!!error}
          aria-describedby={`${id}-msg`}
          {...rest}
        />
        {suffix && <span className="text-sm font-medium text-muted">{suffix}</span>}
        {valid && <CheckCircle size={18} className="shrink-0 text-ok" aria-label="Valid" />}
      </div>
    </Shell>
  );
}

type AreaProps = Base & TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string; maxLength: number };

export function Textarea({ label, icon: Icon, helper, error, valid: _valid, optional, ...rest }: AreaProps) {
  const id = useId();
  return (
    <Shell
      id={id} label={label} helper={helper} error={error} optional={optional}
      extra={<span className="shrink-0 text-muted tabular-nums">{rest.value.length}/{rest.maxLength}</span>}
    >
      <div className={`${box(error)} items-start gap-2.5 py-3`}>
        <Icon size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden />
        <textarea
          id={id} rows={4}
          className="min-w-0 flex-1 resize-y bg-transparent text-base outline-none focus-visible:outline-none sm:text-sm"
          aria-invalid={!!error} aria-describedby={`${id}-msg`}
          {...rest}
        />
      </div>
    </Shell>
  );
}
