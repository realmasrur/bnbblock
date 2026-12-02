import { Check, CheckCircle, FileCode2, LoaderCircle, Send, ShieldCheck, Wallet, X } from 'lucide-react';
import type { Deployment } from '../../hooks/useDeployToken';

type State = 'done' | 'active' | 'todo' | 'error';

export function DeploymentTimeline({ d, connected }: { d: Deployment; connected: boolean }) {
  const sent = !!d.txHash;
  const ok = d.status === 'success';
  const bad = d.status === 'failed' || d.status === 'network_error';
  const items: { label: string; icon: typeof Wallet; state: State; note?: string }[] = [
    { label: 'Wallet connected', icon: Wallet, state: connected ? 'done' : 'todo' },
    { label: 'Token details validated', icon: CheckCircle, state: 'done' },
    { label: 'Contract prepared', icon: FileCode2, state: d.prepared ? 'done' : bad ? 'error' : d.status === 'idle' ? 'todo' : 'active' },
    {
      label: 'Transaction submitted', icon: Send,
      state: sent ? 'done' : bad && d.prepared ? 'error' : d.prepared ? 'active' : 'todo',
      note: d.status === 'awaiting_signature' && d.prepared ? 'Waiting for wallet signature' : undefined,
    },
    { label: 'Waiting for confirmation', icon: LoaderCircle, state: ok ? 'done' : bad && sent ? 'error' : sent ? 'active' : 'todo' },
    {
      label: 'Contract verified', icon: ShieldCheck,
      state: d.verification === 'verified' ? 'done' : d.verification === 'failed' ? 'error' : d.verification === 'pending' ? 'active' : 'todo',
      note: d.verification === 'unavailable' ? 'Not verified yet — verification service unavailable' : d.verification === 'pending' ? 'Verification in progress' : undefined,
    },
  ];
  const ring: Record<State, string> = {
    done: 'border-ok bg-green-50 text-ok',
    active: 'border-brand bg-brand-soft text-ink',
    todo: 'border-line text-gray-400',
    error: 'border-bad bg-red-50 text-bad',
  };
  return (
    <ol>
      {items.map((it, i) => {
        const Icon = it.state === 'done' ? Check : it.state === 'error' ? X : it.icon;
        return (
          <li key={it.label} className="relative flex animate-enter gap-3 pb-5 last:pb-0">
            {i < items.length - 1 && <span aria-hidden className="absolute top-9 bottom-0 left-[17px] w-px bg-line" />}
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-full border ${ring[it.state]}`}>
              <Icon size={18} className={Icon === LoaderCircle && it.state === 'active' ? 'animate-spin' : ''} aria-hidden />
            </span>
            <div className="pt-1.5 text-sm">
              <div className={it.state === 'todo' ? 'text-muted' : 'font-medium'}>{it.label}<span className="sr-only">: {it.state}</span></div>
              {it.note && <div className="text-xs text-muted">{it.note}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
