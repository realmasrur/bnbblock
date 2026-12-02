import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { IS_MAINNET, NETWORK_OPTIONS, setNetwork } from '../../config/chains';

export function NetworkSwitcher({ align = 'right' }: { align?: 'left' | 'right' }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = IS_MAINNET ? 'mainnet' : 'testnet';
  const active = NETWORK_OPTIONS.find((o) => o.id === current)!;

  useEffect(() => {
    if (!open) return;
    const click = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', click); document.removeEventListener('keydown', key); };
  }, [open]);

  const dot = (id: string) => <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${id === 'mainnet' ? 'bg-ok' : 'bg-brand'}`} />;

  return (
    <div ref={box} className="relative">
      <button
        type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}
        className="flex min-h-11 items-center gap-2 rounded-field border border-line bg-white px-3 text-sm font-medium transition-all duration-300 ease-smooth hover:border-gray-300 hover:bg-surface"
      >
        <span className="sr-only">Network:</span>
        {dot(current)}{active.label}
        <ChevronDown size={16} aria-hidden className={`text-muted transition-transform duration-300 ease-smooth ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="listbox" aria-label="Network" className={`animate-enter absolute top-full z-50 mt-2 w-72 rounded-card border border-line bg-white p-2 shadow-lift ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {NETWORK_OPTIONS.map((o) => (
            <li key={o.id} role="option" aria-selected={o.id === current}>
              <button
                type="button"
                onClick={() => { setOpen(false); if (o.id !== current) setNetwork(o.id); }}
                className={`flex w-full items-start gap-3 rounded-field p-3 text-left transition-colors duration-200 ${o.id === current ? 'bg-brand-soft' : 'hover:bg-surface'}`}
              >
                <span className="mt-1.5">{dot(o.id)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{o.label} <span className="font-normal text-muted">· chain {o.chainId}</span></span>
                  <span className="block text-xs leading-5 text-muted">{o.hint}</span>
                </span>
                {o.id === current && <Check size={18} aria-label="Selected" className="mt-0.5 shrink-0" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
