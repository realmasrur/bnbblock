import { useState } from 'react';
import { LogOut, Menu, Wallet as WalletIcon, X } from 'lucide-react';
import logo from '../../assets/logo.png';
import { bnb, truncate } from '../../lib/format';
import type { Wallet } from '../../wallet/useWallet';
import { Button } from '../ui/Button';
import { NetworkSwitcher } from './NetworkSwitcher';

const links = [
  { href: '#/', label: 'Create Token' },
  { href: '#/scan', label: 'Security Scan' },
  { href: '#/tokens', label: 'My Tokens' },
  { href: '#/docs', label: 'Docs' },
];

export function Header({ wallet, route, onConnect }: { wallet: Wallet; route: string; onConnect: () => void }) {
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === '#/' ? route === '#/' || route === '' : route.startsWith(href));

  const account = wallet.isConnected ? (
    <button type="button" onClick={onConnect} className="flex min-h-11 items-center gap-2 rounded-btn border border-line px-4 text-sm font-medium transition-all duration-300 ease-smooth hover:bg-surface hover:shadow-soft">
      <span className={`size-2 rounded-full ${wallet.wrongNetwork ? 'bg-warn' : 'bg-ok'}`} aria-hidden />
      <span className="font-mono">{truncate(wallet.address)}</span>
      <span className="hidden text-muted tabular-nums xl:inline">{bnb(wallet.balance, 4)}</span>
    </button>
  ) : (
    <>
      <Button onClick={onConnect} loading={wallet.isConnecting} icon={<WalletIcon size={18} />} className="max-sm:hidden">Connect Wallet</Button>
      {/* Phones get the bare wallet icon, no coloured circle. */}
      <button
        type="button" onClick={onConnect} aria-label="Connect Wallet" disabled={wallet.isConnecting}
        className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-all duration-300 ease-smooth hover:bg-gray-100 active:scale-90 sm:hidden"
      >
        <WalletIcon size={24} aria-hidden className={wallet.isConnecting ? 'animate-pulse' : ''} />
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-6 lg:h-[72px]">
        <div>
          <button type="button" className="inline-flex size-11 items-center justify-center rounded-full transition hover:bg-gray-100 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <a href="#/" aria-label="BNBBlock home" className="rounded-xl"><img src={logo} alt="BNBBlock" className="size-11 transition-transform duration-500 ease-spring hover:rotate-6 hover:scale-110 lg:size-12" /></a>
        <div className="flex items-center justify-end gap-2">
          <div className="hidden md:block"><NetworkSwitcher /></div>
          {account}
        </div>
      </div>
      <nav aria-label="Main" className={`${open ? 'block' : 'hidden'} border-t border-line lg:block`}>
        <ul className="mx-auto flex max-w-[1360px] flex-col px-4 py-2 lg:flex-row lg:justify-center lg:gap-1 lg:py-0">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? 'page' : undefined}
                className={`block border-b-2 px-4 py-3 text-sm font-medium transition-colors duration-300 ${active(l.href) ? 'border-brand text-ink' : 'border-transparent text-muted hover:text-ink'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="py-2 md:hidden"><NetworkSwitcher align="left" /></li>
          {wallet.isConnected && (
            <li className="lg:hidden"><Button variant="ghost" icon={<LogOut size={18} />} onClick={wallet.disconnect}>Disconnect</Button></li>
          )}
        </ul>
      </nav>
    </header>
  );
}
