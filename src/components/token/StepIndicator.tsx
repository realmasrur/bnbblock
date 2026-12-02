import { Check, ClipboardCheck, FileText, Layers, Rocket } from 'lucide-react';

export const STEPS = [
  { label: 'Details', long: 'Token details', icon: FileText },
  { label: 'Supply', long: 'Supply', icon: Layers },
  { label: 'Review', long: 'Review', icon: ClipboardCheck },
  { label: 'Deploy', long: 'Deploy', icon: Rocket },
];

export function StepIndicator({ step, reachable, onStep }: { step: number; reachable: number; onStep: (n: number) => void }) {
  return (
    <ol className="mb-5 grid grid-cols-4" aria-label="Progress">
      {STEPS.map((s, i) => {
        const done = i < step;
        return (
          <li key={s.label} className="relative flex justify-center">
            {i > 0 && <span aria-hidden className={`absolute top-5 right-1/2 h-0.5 w-full ${i <= step ? 'bg-brand' : 'bg-line'}`} />}
            <button
              type="button" disabled={i > reachable} onClick={() => onStep(i)} aria-current={i === step ? 'step' : undefined}
              className="relative z-10 flex flex-col items-center gap-1.5 rounded-lg text-xs font-medium disabled:cursor-not-allowed"
            >
              <span className={`flex size-10 items-center justify-center rounded-full border-2 transition ${i === step ? 'border-brand bg-brand' : done ? 'border-brand bg-white' : 'border-line bg-white text-muted'}`}>
                {done ? <Check size={18} /> : <s.icon size={18} />}
              </span>
              <span className={i === step ? 'text-ink' : 'text-muted'}>
                <span className="sm:hidden">{s.label}</span><span className="hidden sm:inline">{s.long}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
