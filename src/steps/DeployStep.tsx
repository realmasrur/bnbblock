import { CircleAlert, CircleCheck, ExternalLink, Plus, RefreshCw, Rocket, Share2, Wallet as WalletIcon, Mail, FileText } from 'lucide-react';
import { DeploymentTimeline } from '../components/token/DeploymentTimeline';
import { StepActions } from '../components/token/StepActions';
import { AddressDisplay } from '../components/ui/AddressDisplay';
import { Button, buttonClass } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { NETWORK, SUPPORT_EMAIL } from '../config/chains';
import type { useDeployToken } from '../hooks/useDeployToken';
import type { DeployStatus, TokenForm } from '../lib/types';
import type { Wallet } from '../wallet/useWallet';

const titles: Record<DeployStatus, string> = {
  idle: 'Ready to deploy',
  awaiting_signature: 'Waiting for wallet signature',
  submitted: 'Transaction submitted',
  confirming: 'Confirming',
  success: 'Success',
  failed: 'Failed',
  network_error: 'Network error',
};

interface Props {
  d: ReturnType<typeof useDeployToken>;
  form: TokenForm;
  wallet: Wallet;
  deployer: string;
  onRetry: () => void;
  onNew: () => void;
}

export function DeployStep({ d, form, wallet, deployer, onRetry, onNew }: Props) {
  const toast = useToast();
  const tokenUrl = d.contractAddress ? `${NETWORK.explorer}/token/${d.contractAddress}` : '';

  async function addToken() {
    try {
      await wallet.watchToken({ address: d.contractAddress!, symbol: form.symbol });
      toast('Token request sent to your wallet');
    } catch {
      toast('Your wallet could not add the token. Add it manually with the contract address.', 'error');
    }
  }

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: `${form.name} (${form.symbol})`, url: tokenUrl });
      else { await navigator.clipboard.writeText(tokenUrl); toast('Link copied'); }
    } catch { /* share sheet dismissed */ }
  }

  const hashRows = d.txHash && (
    <div className="mt-5 space-y-3 border-t border-line pt-4 text-left text-sm">
      <div><div className="text-xs text-muted">Transaction hash</div><AddressDisplay value={d.txHash} href={`${NETWORK.explorer}/tx/${d.txHash}`} /></div>
      {d.contractAddress && (
        <div><div className="text-xs text-muted">Contract address</div><AddressDisplay full value={d.contractAddress} href={`${NETWORK.explorer}/address/${d.contractAddress}`} /></div>
      )}
      <a className="inline-flex items-center gap-1.5 font-semibold underline decoration-brand decoration-2 underline-offset-4" href={`${NETWORK.explorer}/tx/${d.txHash}`} target="_blank" rel="noreferrer">
        View on BscScan<ExternalLink size={16} />
      </a>
    </div>
  );

  if (d.status === 'success') {
    return (
      <div className="space-y-4">
        <Card className="text-center">
          <CircleCheck size={64} className="mx-auto animate-pop text-ok" aria-hidden />
          <h2 className="mt-3 text-2xl font-bold">Your token is live</h2>
          <p className="mt-1 text-muted">{form.name} · {form.symbol}</p>
          <dl className="mt-5 space-y-2 text-left text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted">Network</dt><dd className="text-right">{NETWORK.name}</dd></div>
            <div className="flex items-center justify-between gap-3"><dt className="text-muted">Deployer</dt><dd><AddressDisplay value={deployer} /></dd></div>
          </dl>
          {hashRows}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={`#/token/${d.contractAddress}`} className={buttonClass('primary')}><FileText size={18} />View token page</a>
            <Button variant="secondary" icon={<WalletIcon size={18} />} onClick={addToken}>Add token to MetaMask</Button>
            <Button variant="secondary" icon={<Share2 size={18} />} onClick={share}>Share</Button>
            <Button variant="secondary" icon={<Plus size={18} />} onClick={onNew}>Create another token</Button>
          </div>
        </Card>
        <Card><DeploymentTimeline d={d} connected={wallet.isConnected} /></Card>
      </div>
    );
  }

  const failed = d.status === 'failed' || d.status === 'network_error';
  const pendingUnknown = d.status === 'network_error' && !!d.txHash;
  return (
    <div>
      <Card title={failed ? undefined : 'Deployment status'} icon={Rocket}>
        {failed ? (
          <div className="mb-6 text-center" role="alert">
            <CircleAlert size={56} className="mx-auto animate-pop text-bad" aria-hidden />
            <h2 className="mt-3 text-xl font-bold">{pendingUnknown ? 'Confirmation not received' : titles[d.status] === 'Failed' ? 'Deployment failed' : 'Network error'}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{d.error?.message}</p>
            {!pendingUnknown && (
              <div className="mt-4 rounded-xl bg-surface p-4 text-left text-sm">
                <div className="font-medium">Common causes</div>
                <ul className="mt-1 list-disc pl-5 leading-7 text-muted">
                  <li>The signature request was rejected</li><li>Insufficient BNB</li><li>Wrong network selected</li><li>The transaction reverted</li>
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p role="status" className="mb-5 rounded-xl bg-brand-soft px-4 py-3 text-sm font-medium">
            {titles[d.status]}
            {d.status === 'awaiting_signature' && <span className="block font-normal text-muted">{d.prepared ? 'Check your wallet and confirm. The wallet shows the final network fee.' : 'Preparing your contract…'}</span>}
          </p>
        )}
        <DeploymentTimeline d={d} connected={wallet.isConnected} />
        {hashRows}
      </Card>
      <StepActions>
        {failed ? (
          <>
            <a className={buttonClass('secondary')} href={`mailto:${SUPPORT_EMAIL}?subject=Token%20deployment%20help&body=Transaction%3A%20${d.txHash ?? 'not submitted'}`}><Mail size={18} />Contact support</a>
            {pendingUnknown
              ? <Button icon={<RefreshCw size={18} />} onClick={d.recheck}>Check again</Button>
              : <Button icon={<RefreshCw size={18} />} onClick={onRetry}>Try again</Button>}
          </>
        ) : (
          <Button loading disabled>{titles[d.status]}</Button>
        )}
      </StepActions>
    </div>
  );
}
