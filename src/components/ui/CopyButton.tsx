import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useToast } from './Toast';

export function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);
  const toast = useToast();
  return (
    <button
      type="button" aria-label={label} title={label}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-gray-100 hover:text-ink"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          toast('Copied to clipboard');
          setTimeout(() => setDone(false), 1500);
        } catch {
          toast('Could not copy. Select the text and copy it manually.', 'error');
        }
      }}
    >
      {done ? <Check size={18} className="text-ok" /> : <Copy size={18} />}
    </button>
  );
}
