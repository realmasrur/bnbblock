import { useState } from 'react';
import { ClipboardCheck, Pencil, Rocket } from 'lucide-react';
import { CostSummaryCard } from '../components/token/CostSummaryCard';
import { StepActions } from '../components/token/StepActions';
import { Alert } from '../components/ui/Alert';
import { AddressDisplay } from '../components/ui/AddressDisplay';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { DISCLAIMER, NETWORK, TEMPLATE_NAME } from '../config/chains';
import type { CostEstimate } from '../hooks/useCostEstimate';
import { groupDigits, usd } from '../lib/format';
import type { TokenForm } from '../lib/types';

interface Props {
  form: TokenForm;
  account: string;
  cost: CostEstimate;
  wrongNetwork: boolean;
  onEdit: () => void;
  onDeploy: () => void;
}

export function ReviewStep({ form, account, cost, wrongNetwork, onEdit, onDeploy }: Props) {
  const [agreed, setAgreed] = useState(false);
  const recipient = form.useConnectedWallet ? account : form.recipient;
  const ready = agreed && !wrongNetwork && cost.insufficient === false && cost.networkFeeBnb !== null && !!NETWORK.factory;

  const rows: [string, React.ReactNode][] = [
    ['Network', NETWORK.name],
    ['Token standard', 'BEP-20'],
    ['Name', form.name.trim()],
    ['Symbol', form.symbol],
    ['Decimals', '18'],
    ['Total supply', `${groupDigits(form.supply)} ${form.symbol}`],
    ['Initial recipient', <AddressDisplay value={recipient} />],
    ['Burnable', form.burnable ? 'Yes' : 'No'],
    ['Pausable', form.pausable ? 'Yes' : 'No'],
    ['Contract template', TEMPLATE_NAME],
    ['Deployer wallet', <AddressDisplay value={account} />],
    ['BNBBlock service fee', '$0.05'],
    ['Estimated network fee', usd(cost.networkFeeUsd)],
    ['Total estimated cost', usd(cost.totalUsd)],
  ];

  return (
    <div>
      <Card title="Review your token" icon={ClipboardCheck}>
        <dl className="divide-y divide-line text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-3 py-2.5">
              <dt className="text-muted">{k}</dt><dd className="text-right font-medium break-words tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 space-y-4">
          <CostSummaryCard cost={cost} />
          {!NETWORK.factory && <Alert tone="error">Deployment is not configured yet: set the factory address for this network in .env.</Alert>}
          {cost.insufficient && <Alert tone="error">Your wallet needs enough BNB to cover the network fee. It also needs to cover the $0.05 service fee.</Alert>}
          <Alert tone="info">{DISCLAIMER}</Alert>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 size-4 shrink-0 accent-brand" />
            I understand that I am deploying a smart contract and that blockchain transactions cannot be reversed.
          </label>
          <p className="text-xs text-muted">Your token contract will be submitted for verification after deployment. You keep full ownership of your token.</p>
        </div>
      </Card>
      <StepActions>
        <Button variant="secondary" onClick={onEdit} icon={<Pencil size={18} />}>Edit details</Button>
        <Button onClick={onDeploy} disabled={!ready} icon={<Rocket size={18} />}>Deploy token</Button>
      </StepActions>
    </div>
  );
}
