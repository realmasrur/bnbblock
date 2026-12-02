import { useState } from 'react';
import { AlignLeft, ArrowRight, Coins, FileText, Globe, Hash, Settings2 } from 'lucide-react';
import { LogoUpload } from '../components/token/LogoUpload';
import { StepActions } from '../components/token/StepActions';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Field';
import type { TokenForm } from '../lib/types';
import { LIMITS, cleanSymbol, isEmpty, validateDetails } from '../lib/validation';

export interface StepProps {
  form: TokenForm;
  update: (patch: Partial<TokenForm>) => void;
  onNext: () => void;
}

export function DetailsStep({ form, update, onNext }: StepProps) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const errors = validateDetails(form);
  const touch = (k: string) => () => setTouched((t) => ({ ...t, [k]: true }));
  const shown = (k: 'name' | 'symbol' | 'website') => (touched[k] ? errors[k] : undefined);
  const ready = isEmpty(errors);

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (ready) onNext(); }}>
      <Card title="Token details" icon={FileText}>
        <div className="space-y-5">
          <Input label="Token name" icon={Coins} placeholder="My Cool Token" required maxLength={LIMITS.name}
            value={form.name} onChange={(e) => update({ name: e.target.value })} onBlur={touch('name')}
            helper="This is the full name shown in wallets and explorers." error={shown('name')} valid={!errors.name} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
            <Input label="Token symbol" icon={Hash} placeholder="MYT" required autoCapitalize="characters" autoComplete="off"
              value={form.symbol} onChange={(e) => update({ symbol: cleanSymbol(e.target.value) })} onBlur={touch('symbol')}
              helper="Short ticker shown next to your token, such as MYT." error={shown('symbol')} valid={!errors.symbol} />
            <Input label="Decimals" icon={Settings2} value="18" disabled readOnly helper="18 is the standard for most BEP-20 tokens." />
          </div>
          <LogoUpload value={form.logo} onChange={(logo) => update({ logo })} />
          <Input label="Website" icon={Globe} type="url" optional placeholder="https://yourproject.com"
            value={form.website} onChange={(e) => update({ website: e.target.value.trim() })} onBlur={touch('website')} error={shown('website')} />
          <Textarea label="Description" icon={AlignLeft} optional maxLength={LIMITS.description}
            value={form.description} onChange={(e) => update({ description: e.target.value })}
            helper="Explain what your token represents. Avoid financial promises." />
          <p className="text-xs leading-5 text-muted">Logo, website and description are saved with your BNBBlock token page. They are not stored in the contract.</p>
        </div>
      </Card>
      <StepActions>
        <Button type="submit" disabled={!ready}>Continue to supply<ArrowRight size={18} /></Button>
      </StepActions>
    </form>
  );
}
