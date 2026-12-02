import { ExternalLink } from 'lucide-react';
import { truncate } from '../../lib/format';
import { CopyButton } from './CopyButton';

export function AddressDisplay({ value, href, full = false }: { value: string; href?: string; full?: boolean }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1">
      <span className={`font-mono text-sm ${full ? 'break-all' : ''}`} title={value}>{full ? value : truncate(value)}</span>
      <CopyButton value={value} label="Copy address or hash" />
      {href && (
        <a href={href} target="_blank" rel="noreferrer" aria-label="Open on BscScan" className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-gray-100 hover:text-ink">
          <ExternalLink size={18} />
        </a>
      )}
    </span>
  );
}
