import { Coins, Receipt, Wallet } from 'lucide-react';
import mascot from '../assets/mascot-home.webp';
import { Button, buttonClass } from '../components/ui/Button';
import { DISCLAIMER } from '../config/chains';

const features = [
  { icon: Coins, title: 'Simple creation', text: 'Create a standard fixed-supply BEP-20 token.' },
  { icon: Wallet, title: 'Wallet-controlled', text: 'Your wallet signs and pays the network fee.' },
  { icon: Receipt, title: 'Transparent pricing', text: '$0.05 BNBBlock fee plus the live network fee.' },
];

const process = [
  { title: 'Connect wallet', text: 'Use MetaMask or another EVM wallet. No seed phrase or private key is ever requested.' },
  { title: 'Enter token details', text: 'Name, symbol and supply. Deploy to BNB Smart Chain Testnet first.' },
  { title: 'Confirm and deploy', text: 'Review both fees, then sign one transaction in your wallet.' },
];

export function Onboarding({ onConnect, connecting }: { onConnect: () => void; connecting: boolean }) {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <section className="animate-enter bg-[radial-gradient(ellipse_at_top,rgb(240_185_11/0.09),transparent_65%)] py-14 text-center sm:py-20">
        <img src={mascot} alt="BNBBlock mascot having an idea at a laptop" className="animate-float mx-auto mb-4 h-48 w-auto sm:h-60" />
        <span className="inline-block rounded-full border border-brand/50 bg-brand-soft px-3.5 py-1 text-xs font-semibold">BNB Smart Chain</span>
        <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">Create your <span className="whitespace-nowrap">BEP-20</span> token in minutes</h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">No code. No Remix. Connect your wallet, choose your token details, and deploy directly on BNB Smart Chain.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={onConnect} loading={connecting} icon={<Wallet size={18} />} className="min-h-12 px-6">Connect Wallet</Button>
          <button type="button" className={buttonClass('secondary', 'min-h-12 px-6')} onClick={() => document.getElementById('how')?.scrollIntoView()}>Learn how it works</button>
        </div>
      </section>
      <ul className="grid gap-4 md:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="rounded-card border border-line p-5 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-lift">
            <f.icon size={24} aria-hidden />
            <h2 className="mt-3 font-semibold">{f.title}</h2>
            <p className="mt-1 text-sm leading-6 text-muted">{f.text}</p>
          </li>
        ))}
      </ul>
      <section id="how" className="scroll-mt-32 py-14">
        <h2 className="text-center text-2xl font-bold">How it works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {process.map((p, i) => (
            <li key={p.title} className="rounded-card bg-surface p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-brand text-sm font-bold">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 space-y-2 text-center text-xs leading-5 text-muted">
          <p>BNBBlock charges a flat $0.05 service fee. Network fees are paid in BNB and may vary.</p>
          <p>{DISCLAIMER}</p>
          <p>BNBBlock is an independent tool and is not affiliated with or endorsed by BNB Chain.</p>
        </div>
      </section>
    </div>
  );
}
