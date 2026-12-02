import { useEffect, useState } from 'react';
import { Coins, Wallet } from 'lucide-react';
import { TokenAvatar } from '../components/token/TokenAvatar';
import { AddressDisplay } from '../components/ui/AddressDisplay';
import { Button, buttonClass } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState, Skeleton } from '../components/ui/Feedback';
import { NETWORK } from '../config/chains';
import { getToken, listDeployments } from '../lib/api';
import { groupDigits } from '../lib/format';
import type { DeploymentRecord } from '../lib/types';

export function MyTokens({ account, onConnect }: { account: string; onConnect: () => void }) {
  const [items, setItems] = useState<DeploymentRecord[] | null>(null);
  useEffect(() => {
    setItems(null);
    if (account) listDeployments(account).then(setItems).catch(() => setItems([]));
  }, [account]);

  if (!account) return <EmptyState icon={Wallet} title="Connect your wallet" text="Connect to see the tokens deployed from your address." action={<Button onClick={onConnect}>Connect Wallet</Button>} />;
  if (!items) return <div className="space-y-3"><Skeleton className="h-20" /><Skeleton className="h-20" /></div>;
  if (!items.length) return <EmptyState icon={Coins} title="No tokens yet" text="Tokens you deploy with this wallet will appear here." action={<a href="#/" className={buttonClass()}>Create a token</a>} />;

  return (
    <ul className="space-y-3">
      {items.map((r) => (
        <li key={r.id} className="flex flex-wrap items-center gap-3 rounded-card border border-line p-4">
          <TokenAvatar logo={r.token.logo} symbol={r.token.symbol} />
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold">{r.token.name} <span className="text-muted">{r.token.symbol}</span></div>
            <div className="text-xs text-muted capitalize">{r.status.replace('_', ' ')} · {new Date(r.createdAt).toLocaleDateString()}</div>
          </div>
          {r.contractAddress
            ? <a className={buttonClass('secondary')} href={`#/token/${r.contractAddress}`}>View</a>
            : <AddressDisplay value={r.txHash} href={`${NETWORK.explorer}/tx/${r.txHash}`} />}
        </li>
      ))}
    </ul>
  );
}

export function TokenPage({ address }: { address: string }) {
  const [record, setRecord] = useState<DeploymentRecord | null | undefined>(undefined);
  useEffect(() => { getToken(address).then(setRecord).catch(() => setRecord(null)); }, [address]);

  if (record === undefined) return <Skeleton className="h-48" />;
  if (!record) return <EmptyState icon={Coins} title="Token not found" text="BNBBlock has no record of this contract." action={<a href="#/" className={buttonClass()}>Create a token</a>} />;
  const t = record.token;
  return (
    <Card>
      <div className="flex items-center gap-4"><TokenAvatar logo={t.logo} symbol={t.symbol} /><div><h1 className="text-2xl font-bold break-words">{t.name}</h1><p className="text-muted">{t.symbol} · {NETWORK.name}</p></div></div>
      {t.description && <p className="mt-4 text-sm leading-6 whitespace-pre-wrap">{t.description}</p>}
      {t.website && /^https?:\/\//i.test(t.website) && <a className="mt-3 block text-sm break-all underline" href={t.website} target="_blank" rel="noreferrer nofollow">{t.website}</a>}
      <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
        <div><dt className="text-muted">Contract</dt><dd><AddressDisplay full value={record.contractAddress!} href={`${NETWORK.explorer}/address/${record.contractAddress}`} /></dd></div>
        <div><dt className="text-muted">Total supply at launch</dt><dd className="tabular-nums">{groupDigits(t.supply)} {t.symbol}</dd></div>
        <div><dt className="text-muted">Features</dt><dd>Burnable: {t.burnable ? 'Yes' : 'No'} · Pausable: {t.pausable ? 'Yes' : 'No'} · Mintable: No</dd></div>
      </dl>
      <p className="mt-4 text-xs text-muted">Project details are provided by the creator. This page is not an audit or endorsement.</p>
    </Card>
  );
}
