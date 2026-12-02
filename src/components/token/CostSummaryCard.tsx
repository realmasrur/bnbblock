import { IS_MAINNET } from '../../config/chains';
import type { CostEstimate } from '../../hooks/useCostEstimate';
import { bnb, usd } from '../../lib/format';
import { Skeleton } from '../ui/Feedback';
import { Tooltip } from '../ui/Tooltip';

function Row({ label, tip, value, sub }: { label: string; tip: string; value: string; sub: number | null }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="flex items-center gap-1 text-muted">{label}<Tooltip text={tip} /></dt>
      <dd className="text-right tabular-nums">
        <div className="font-semibold">{value}</div>
        {sub === null ? <Skeleton className="mt-1 ml-auto h-3 w-20" /> : <div className="text-xs text-muted">≈ {bnb(sub)}</div>}
      </dd>
    </div>
  );
}

export function CostSummaryCard({ cost }: { cost: CostEstimate }) {
  return (
    <section aria-label="Cost summary" className="rounded-card border border-brand/60 bg-brand-soft p-5 text-sm">
      <h2 className="mb-3 font-semibold">Estimated total cost</h2>
      <dl className="space-y-3">
        <Row label="BNBBlock service fee" tip="A flat $0.05 USD per token deployment, paid in BNB at the on-chain price." value="$0.05" sub={cost.serviceFeeBnb} />
        <Row label="Estimated network fee" tip="Gas paid to BNB Smart Chain validators, not to BNBBlock. Your wallet shows the final figure." value={usd(cost.networkFeeUsd)} sub={cost.networkFeeBnb} />
      </dl>
      <div className="mt-3 flex items-baseline justify-between border-t border-brand/40 pt-3">
        <span className="font-semibold">Estimated total</span>
        <span className="text-2xl font-bold tabular-nums">{usd(cost.totalUsd)}</span>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted">
        The network fee is an estimate and may change before you confirm.
        {!IS_MAINNET && ' Testnet BNB has no real value; USD figures are illustrative.'}
        {cost.updatedAt && ` Updated ${cost.updatedAt.toLocaleTimeString()}.`}
      </p>
    </section>
  );
}
