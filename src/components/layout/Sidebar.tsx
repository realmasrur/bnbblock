import { Check, ShieldCheck } from 'lucide-react';
import { NETWORK } from '../../config/chains';
import { bnb } from '../../lib/format';
import type { Wallet } from '../../wallet/useWallet';
import { AddressDisplay } from '../ui/AddressDisplay';
import { STEPS } from '../token/StepIndicator';

export function Sidebar({ step, reachable, onStep, wallet }: { step: number; reachable: number; onStep: (n: number) => void; wallet: Wallet }) {
  return (
    <aside className="space-y-4 md:sticky md:top-36 md:self-start">
      <nav aria-label="Steps" className="hidden rounded-card border border-line p-2 md:block">
        {STEPS.map((s, i) => (
          <button
            key={s.label} type="button" disabled={i > reachable} onClick={() => onStep(i)} aria-current={i === step ? 'step' : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition disabled:cursor-not-allowed disabled:text-gray-400 ${i === step ? 'bg-brand-soft' : 'enabled:hover:bg-surface'}`}
          >
            <s.icon size={20} aria-hidden /><span className="flex-1">{s.long}</span>
            {i < step && <Check size={16} className="text-ok" aria-label="Done" />}
          </button>
        ))}
      </nav>
      <div className="rounded-card border border-line bg-surface p-4 text-sm">
        <h2 className="mb-3 font-semibold">Wallet</h2>
        <AddressDisplay value={wallet.address} />
        <dl className="mt-2 space-y-2">
          <div><dt className="text-xs text-muted">Network</dt><dd className={wallet.wrongNetwork ? 'font-medium text-warn' : ''}>{wallet.wrongNetwork ? 'Wrong network' : NETWORK.name}</dd></div>
          <div><dt className="text-xs text-muted">Balance</dt><dd className="tabular-nums">{bnb(wallet.balance, 4)}</dd></div>
        </dl>
        <p className="mt-3 flex gap-2 border-t border-line pt-3 text-xs leading-5 text-muted">
          <ShieldCheck size={16} className="mt-0.5 shrink-0" aria-hidden />Your wallet signs everything. BNBBlock does not custody your funds.
        </p>
      </div>
    </aside>
  );
}
