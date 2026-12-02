import { NETWORK } from '../../config/chains';
import { groupDigits, truncate } from '../../lib/format';
import type { TokenForm } from '../../lib/types';
import { TokenAvatar } from './TokenAvatar';

const Badge = ({ children, yellow }: { children: string; yellow?: boolean }) => (
  <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${yellow ? 'border-brand/50 bg-brand-soft' : 'border-line bg-white text-muted'}`}>{children}</span>
);

export function TokenPreviewCard({ form, deployer }: { form: TokenForm; deployer: string }) {
  const rows = [
    ['Total supply', form.supply ? groupDigits(form.supply) : '1,000,000'],
    ['Network', NETWORK.name],
    ['Deployed by', deployer ? truncate(deployer) : 'Not connected'],
    ['BNBBlock service fee', '$0.05'],
    ['Network fee', 'Paid by your wallet'],
  ];
  return (
    <section aria-label="Token preview" className="rounded-card border border-line bg-surface p-5">
      <h2 className="mb-4 font-semibold">Token preview</h2>
      <div className="flex items-center gap-3">
        <TokenAvatar logo={form.logo} symbol={form.symbol} />
        <div className="min-w-0">
          <div className={`truncate text-lg font-semibold ${form.name ? '' : 'text-gray-400'}`}>{form.name || 'My Cool Token'}</div>
          <div className={`text-sm font-medium ${form.symbol ? 'text-muted' : 'text-gray-400'}`}>{form.symbol || 'MYT'}</div>
        </div>
      </div>
      <dl className="mt-4 divide-y divide-line text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 py-2.5">
            <dt className="text-muted">{k}</dt>
            <dd className="min-w-0 text-right font-medium break-all tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge>Standard Fixed Supply</Badge>
        <Badge yellow>$0.05 service fee</Badge>
        <Badge>Network fee paid by your wallet</Badge>
      </div>
    </section>
  );
}
