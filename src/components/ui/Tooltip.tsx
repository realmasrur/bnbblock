import { useId } from 'react';
import { Info } from 'lucide-react';

export function Tooltip({ text }: { text: string }) {
  const id = useId();
  return (
    <span className="group relative inline-flex align-middle">
      <button type="button" aria-label="More information" aria-describedby={id} className="rounded-full p-0.5 text-muted hover:text-ink">
        <Info size={15} />
      </button>
      <span id={id} role="tooltip" className="invisible absolute bottom-full left-1/2 z-30 mb-2 w-52 -translate-x-1/2 rounded-lg bg-ink px-3 py-2 text-left text-xs leading-5 font-normal text-white opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {text}
      </span>
    </span>
  );
}
