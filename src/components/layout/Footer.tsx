import { useEffect, useState } from 'react';
import { ArrowUp, ChevronDown, ExternalLink, Mail } from 'lucide-react';
import logo from '../../assets/logo.png';
import { IS_MAINNET, NETWORK, NETWORK_OPTIONS, SUPPORT_EMAIL, setNetwork } from '../../config/chains';
import { AddressDisplay } from '../ui/AddressDisplay';

const link = 'group relative inline-block py-1.5 text-sm text-muted transition-colors duration-300 hover:text-ink after:absolute after:bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 after:ease-smooth hover:after:scale-x-100';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line md:border-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold md:pointer-events-none md:py-0 md:pb-3">
        {title}<ChevronDown size={18} aria-hidden className={`text-muted transition-transform duration-300 ease-smooth md:hidden ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ease-smooth md:grid-rows-[1fr] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden"><div className="pb-4 md:pb-0">{children}</div></div>
      </div>
    </div>
  );
}

export function Footer({ stickyBar }: { stickyBar: boolean }) {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 600);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const other = NETWORK_OPTIONS.find((o) => o.id !== (IS_MAINNET ? 'mainnet' : 'testnet'))!;

  return (
    <footer className={`mt-16 border-t border-line bg-surface ${stickyBar ? 'max-md:pb-24' : ''}`}>
      <div className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <a href="#/" className="inline-flex items-center gap-2.5 font-display text-lg font-bold"><img src={logo} alt="" className="size-9 transition-transform duration-500 ease-spring hover:rotate-12" />BNBBlock</a>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">Create a standard BEP-20 token on BNB Smart Chain. Your wallet signs and pays the network fee.</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-4 inline-flex items-center gap-2 rounded-btn border border-line bg-white px-4 py-2 text-sm font-medium transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-soft"><Mail size={16} aria-hidden />Contact support</a>
          </div>
          <Column title="Product">
            <ul>{[['#/', 'Create Token'], ['#/tokens', 'My Tokens'], ['#/scan', 'Security Scan'], ['#/docs', 'Docs']].map(([h, l]) => <li key={h}><a href={h} className={link}>{l}</a></li>)}</ul>
          </Column>
          <Column title="Learn">
            <ul>{[['#/docs/quick-start', 'Quick start'], ['#/docs/fees', 'Fees explained'], ['#/docs/networks', 'Network details'], ['#/docs/faq', 'FAQ']].map(([h, l]) => <li key={h}><a href={h} className={link}>{l}</a></li>)}</ul>
          </Column>
          <Column title="Network">
            <div className="rounded-field border border-line bg-white p-4 text-sm">
              <div className="flex items-center gap-2 font-medium"><span aria-hidden className={`size-2.5 animate-pulse rounded-full ${IS_MAINNET ? 'bg-ok' : 'bg-brand'}`} />{NETWORK.name}</div>
              {NETWORK.factory ? (
                <div className="mt-3"><div className="text-xs text-muted">Factory contract</div><AddressDisplay value={NETWORK.factory} href={`${NETWORK.explorer}/address/${NETWORK.factory}`} /></div>
              ) : (
                <p className="mt-2 text-xs leading-5 text-muted">No factory contract is set for this network yet.</p>
              )}
              <button type="button" onClick={() => setNetwork(other.id)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold underline decoration-brand decoration-2 underline-offset-4 transition hover:text-muted">
                Switch to {other.label}<ExternalLink size={14} aria-hidden />
              </button>
            </div>
          </Column>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-line py-6 text-xs leading-5 text-muted md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl space-y-1.5">
            <p>© {new Date().getFullYear()} BNBBlock. BNBBlock is an independent tool and is not affiliated with or endorsed by BNB Chain. BNBBlock does not custody your funds.</p>
            <p>Token creation does not include an audit, exchange listing, liquidity, marketing, or investment advice.</p>
          </div>
          <button
            type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
            className={`inline-flex size-11 shrink-0 items-center justify-center self-end rounded-full border border-line bg-white text-ink transition-all duration-300 ease-smooth hover:-translate-y-1 hover:bg-brand hover:shadow-brand md:self-start ${showTop ? '' : 'pointer-events-none translate-y-2 opacity-0'}`}
          >
            <ArrowUp size={20} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
