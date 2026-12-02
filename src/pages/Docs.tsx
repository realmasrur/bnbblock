import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Ban, BookOpen, Check, ChevronDown, Coins, FileText, Layers, ListChecks, Network, Receipt, Rocket, Search, ShieldCheck, Wallet, X, type LucideIcon } from 'lucide-react';
import mascot from '../assets/mascot-docs.webp';
import { CopyButton } from '../components/ui/CopyButton';
import { PageBanner } from '../components/ui/PageBanner';
import { buttonClass } from '../components/ui/Button';
import { DISCLAIMER, TEMPLATE_NAME } from '../config/chains';

const SECTIONS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'quick-start', label: 'Quick start', icon: Rocket },
  { id: 'fees', label: 'Fees', icon: Receipt },
  { id: 'template', label: 'Token template', icon: Coins },
  { id: 'networks', label: 'Networks', icon: Network },
  { id: 'faq', label: 'FAQ', icon: BookOpen },
  { id: 'responsibility', label: 'Your responsibility', icon: ShieldCheck },
];

const FAQ = [
  { q: 'Why is my wallet showing a different fee than the estimate?', a: 'Network fees change with demand, and BNBBlock only estimates them. Your wallet shows the final figure before you sign, so check it there.' },
  { q: 'Can I change the supply or add more tokens later?', a: 'No. The supply is minted once at deployment and the template has no mint function. If you need a different supply, deploy a new token.' },
  { q: 'Who owns the token contract?', a: 'Without Pausable, the contract has no owner at all, so nobody can change it. With Pausable, your deploying wallet is the owner and can pause or resume transfers.' },
  { q: 'What happens if the transaction fails?', a: 'If the transaction reverts, no token is created and the BNBBlock service fee is not taken. The network fee for the failed attempt is still paid to the network. Common causes are a rejected signature, too little BNB, or the wrong network.' },
  { q: 'Why should I start on testnet?', a: 'Testnet BNB has no real value, so you can try the whole flow and check your settings at no cost. Switch to mainnet from the selector in the header when you are ready.' },
  { q: 'Where are my logo, website and description stored?', a: 'They are saved with your BNBBlock token page, not inside the contract. Wallets and explorers will not show them unless they are submitted there separately.' },
  { q: 'Is this an audit or an endorsement?', a: 'No. Token creation does not include an audit, listing, liquidity or marketing. BNBBlock is an independent tool and is not affiliated with BNB Chain.' },
];

const NETWORKS = [
  { name: 'BNB Smart Chain Testnet', chainId: '97', symbol: 'tBNB', rpc: 'https://data-seed-prebsc-1-s1.bnbchain.org:8545', explorer: 'https://testnet.bscscan.com' },
  { name: 'BNB Smart Chain Mainnet', chainId: '56', symbol: 'BNB', rpc: 'https://bsc-dataseed.bnbchain.org', explorer: 'https://bscscan.com' },
];

function Section({ id, icon: Icon, title, children }: { id: string; icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-36 rounded-card border border-line bg-white p-5 shadow-soft sm:p-7">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-bold">
        <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft"><Icon size={20} aria-hidden /></span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line last:border-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold sm:text-base">
        {q}
        <ChevronDown size={20} aria-hidden className={`shrink-0 text-muted transition-transform duration-300 ease-smooth ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-smooth ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <p className="overflow-hidden text-sm leading-6 text-muted"><span className="block pb-4">{a}</span></p>
      </div>
    </div>
  );
}

const List = ({ items, ok }: { items: string[]; ok: boolean }) => (
  <ul className="space-y-2.5 text-sm">
    {items.map((t) => (
      <li key={t} className="flex gap-2.5 leading-6">
        {ok ? <Check size={18} className="mt-0.5 shrink-0 text-ok" aria-hidden /> : <X size={18} className="mt-0.5 shrink-0 text-bad" aria-hidden />}{t}
      </li>
    ))}
  </ul>
);

export function Docs({ section }: { section?: string }) {
  const [active, setActive] = useState('quick-start');
  const [query, setQuery] = useState('');
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    if (section) setTimeout(() => go(section), 80);
  }, [section]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -65% 0px' },
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, []);

  const faq = FAQ.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div>
      <PageBanner title="Docs" text="Everything you need to create a standard BEP-20 token with BNBBlock, in plain language." image={mascot} alt="BNBBlock mascot reading a guide beside a docs page">
        <label className="flex max-w-sm items-center gap-2 rounded-btn border border-line bg-white px-4 transition-all duration-300 ease-smooth focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/25">
          <Search size={18} className="shrink-0 text-muted" aria-hidden />
          <input
            type="search" value={query} placeholder="Search the FAQ…" aria-label="Search the FAQ"
            onChange={(e) => { setQuery(e.target.value); if (e.target.value) go('faq'); }}
            className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none focus-visible:outline-none sm:text-sm"
          />
        </label>
      </PageBanner>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[210px_minmax(0,1fr)]">
        <nav aria-label="On this page" className="sticky top-16 z-20 -mx-4 flex gap-2 overflow-x-auto bg-white/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:top-40 lg:mx-0 lg:flex-col lg:gap-1 lg:self-start lg:bg-transparent lg:p-0">
          {SECTIONS.map((s) => (
            <button
              key={s.id} type="button" onClick={() => go(s.id)} aria-current={active === s.id ? 'true' : undefined}
              className={`flex shrink-0 items-center gap-2.5 rounded-btn px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-300 ease-smooth ${active === s.id ? 'bg-brand text-ink shadow-brand' : 'text-muted hover:bg-gray-100 hover:text-ink'}`}
            >
              <s.icon size={18} aria-hidden />{s.label}
            </button>
          ))}
        </nav>

        <div className="min-w-0 space-y-6">
          <Section id="quick-start" icon={Rocket} title="Quick start">
            <ol className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-3">
              {[
                { icon: Wallet, t: 'Connect wallet', d: 'Use MetaMask or another EVM wallet. BNBBlock never asks for your seed phrase or private key.' },
                { icon: FileText, t: 'Enter details', d: 'Choose a name, symbol and total supply, and decide whether holders can burn or you can pause.' },
                { icon: Rocket, t: 'Confirm and deploy', d: 'Review both fees, tick the confirmation and sign one transaction in your wallet.' },
              ].map((s, i) => (
                <li key={s.t} className="rounded-field bg-surface p-4 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-center gap-2.5"><span className="flex size-7 items-center justify-center rounded-full bg-brand text-xs font-bold">{i + 1}</span><s.icon size={20} aria-hidden /></div>
                  <h3 className="mt-3 font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
            <a href="#/" className={buttonClass('primary', 'mt-5')}>Create a token<ArrowRight size={18} /></a>
          </Section>

          <Section id="fees" icon={Receipt} title="Fees">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
              <div className="rounded-field border border-brand/60 bg-brand-soft p-5">
                <div className="text-sm text-muted">BNBBlock service fee</div>
                <div className="mt-1 text-3xl font-bold tabular-nums">$0.05</div>
                <p className="mt-2 text-sm leading-6 text-muted">A flat fee per token deployment, paid in BNB at the on-chain price.</p>
              </div>
              <div className="rounded-field border border-line p-5">
                <div className="text-sm text-muted">Network fee</div>
                <div className="mt-1 text-3xl font-bold">Varies</div>
                <p className="mt-2 text-sm leading-6 text-muted">Paid in BNB to the network, not to BNBBlock. It is an estimate and may change before you confirm.</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">Both fees are shown separately and never combined into one figure. They are paid in a single transaction that your wallet signs, and any excess service-fee payment is refunded.</p>
          </Section>

          <Section id="template" icon={Layers} title="Token template">
            <p className="mb-5 text-sm leading-6 text-muted">Every token uses <strong className="text-ink">{TEMPLATE_NAME}</strong>. It is a fixed template: custom Solidity cannot be pasted in.</p>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
              <div className="rounded-field bg-surface p-5">
                <h3 className="mb-3 flex items-center gap-2 font-semibold"><ListChecks size={20} aria-hidden />Included</h3>
                <List ok items={['Supply minted once, at deployment', '18 decimals', 'BEP-20 compatible', 'Optional burn by holders', 'Optional pause by the owner']} />
              </div>
              <div className="rounded-field bg-surface p-5">
                <h3 className="mb-3 flex items-center gap-2 font-semibold"><Ban size={20} aria-hidden />Not included</h3>
                <List ok={false} items={['Minting after launch', 'Taxes, reflection or buyback', 'Blacklist', 'Upgradeability or proxies', 'Custom code']} />
              </div>
            </div>
          </Section>

          <Section id="networks" icon={Network} title="Networks">
            <p className="mb-5 text-sm leading-6 text-muted">Switch between the two from the selector in the header. Deploy to testnet first. Add either network to your wallet with these details.</p>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
              {NETWORKS.map((n) => (
                <div key={n.chainId} className="rounded-field border border-line p-5">
                  <h3 className="mb-3 font-semibold">{n.name}</h3>
                  <dl className="space-y-2 text-sm">
                    {[['Chain ID', n.chainId], ['Currency', n.symbol], ['RPC URL', n.rpc], ['Explorer', n.explorer]].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-2">
                        <dt className="shrink-0 text-muted">{k}</dt>
                        <dd className="flex min-w-0 items-center gap-1"><span className="truncate font-mono text-xs" title={v}>{v}</span>{k !== 'Currency' && <CopyButton value={v} label={`Copy ${k}`} />}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Section>

          <Section id="faq" icon={BookOpen} title="Frequently asked questions">
            {faq.length ? faq.map((f) => <Faq key={f.q} {...f} />) : <p className="py-6 text-center text-sm text-muted">No answers match “{query}”.</p>}
          </Section>

          <Section id="responsibility" icon={ShieldCheck} title="Your responsibility">
            <p className="text-sm leading-6 text-muted">{DISCLAIMER}</p>
            <p className="mt-3 text-sm leading-6 text-muted">Your wallet signs and pays for everything. BNBBlock does not custody your funds and never asks for a seed phrase or private key.</p>
          </Section>
        </div>
      </div>
    </div>
  );
}
