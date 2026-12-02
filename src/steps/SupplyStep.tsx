import { useState } from 'react';
import { ArrowLeft, ArrowRight, Coins, Flame, Layers, PauseCircle, Wallet } from 'lucide-react';
import { StepActions } from '../components/token/StepActions';
import { Alert } from '../components/ui/Alert';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Field';
import { Toggle } from '../components/ui/Toggle';
import { groupDigits, truncate } from '../lib/format';
import { cleanSupply, isEmpty, validateSupply } from '../lib/validation';
import type { StepProps } from './DetailsStep';

export function SupplyStep({ form, update, onNext, onBack, account }: StepProps & { onBack: () => void; account: string }) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [rejected, setRejected] = useState(false);
  const errors = validateSupply(form);
  const ready = isEmpty(errors);
  const recipient = form.useConnectedWallet ? account : form.recipient;

  const summary = [
    ['Total supply', form.supply ? `${groupDigits(form.supply)} ${form.symbol}` : '—'],
    ['Initial recipient', recipient && !errors.recipient ? truncate(recipient) : '—'],
    ['Mintable after launch', 'No'],
    ['Burnable', form.burnable ? 'Yes' : 'No'],
    ['Pausable', form.pausable ? 'Yes' : 'No'],
  ];

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (ready) onNext(); }}>
      <Card title="Supply and recipient" icon={Layers}>
        <div className="space-y-5">
          <Input label="Total supply" icon={Coins} placeholder="1,000,000" required inputMode="numeric" autoComplete="off" suffix={form.symbol}
            className="tabular-nums" value={groupDigits(form.supply)}
            onChange={(e) => {
              const next = cleanSupply(e.target.value);
              setRejected(next === null);
              if (next !== null) update({ supply: next });
            }}
            onBlur={() => { setRejected(false); setTouched((t) => ({ ...t, supply: true })); }}
            helper="This is the full amount of tokens created at deployment."
            error={rejected ? 'Whole numbers only — no decimals or scientific notation.' : touched.supply || form.supply ? errors.supply : undefined}
            valid={!errors.supply} />
          <div className="space-y-3">
            <Toggle label="Use connected wallet" icon={Wallet} description="This wallet will receive the entire initial supply."
              checked={form.useConnectedWallet} onChange={(useConnectedWallet) => update({ useConnectedWallet })} />
            {form.useConnectedWallet ? (
              <Input label="Initial recipient" icon={Wallet} value={account} readOnly disabled className="font-mono" />
            ) : (
              <Input label="Initial recipient" icon={Wallet} placeholder="0x…" spellCheck={false} autoComplete="off" className="font-mono"
                value={form.recipient} onChange={(e) => update({ recipient: e.target.value.trim() })}
                onBlur={() => setTouched((t) => ({ ...t, recipient: true }))}
                helper="Check this carefully. Tokens sent to a wrong address cannot be recovered."
                error={touched.recipient ? errors.recipient : undefined} valid={!errors.recipient} />
            )}
          </div>
          <fieldset className="space-y-4 border-t border-line pt-5">
            <legend className="float-left mb-4 w-full font-semibold">Optional features</legend>
            <div className="clear-both" />
            <Toggle label="Burnable" icon={Flame} description="Allow holders to permanently burn their tokens." checked={form.burnable} onChange={(burnable) => update({ burnable })} />
            <Toggle label="Pausable" icon={PauseCircle} description="Allow the owner to pause transfers in emergencies." checked={form.pausable} onChange={(pausable) => update({ pausable })} />
            <Alert tone="warning">
              Use only if your project genuinely needs emergency transfer controls.
              {form.pausable && ' Your deploying wallet becomes the owner and can stop all transfers.'}
            </Alert>
          </fieldset>
        </div>
      </Card>
      <Card className="mt-4 !bg-surface">
        <h3 className="mb-2 font-semibold">Supply summary</h3>
        <dl className="text-sm">
          {summary.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-1.5"><dt className="text-muted">{k}</dt><dd className="font-medium break-all tabular-nums">{v}</dd></div>
          ))}
        </dl>
      </Card>
      <StepActions>
        <Button variant="secondary" onClick={onBack} icon={<ArrowLeft size={18} />}>Back</Button>
        <Button type="submit" disabled={!ready}>Review token<ArrowRight size={18} /></Button>
      </StepActions>
    </form>
  );
}
