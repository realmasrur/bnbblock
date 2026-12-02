import { ChevronRight, LogOut, ShieldCheck, Wallet as WalletIcon } from 'lucide-react';
import { NETWORK } from '../../config/chains';
import { classifyError } from '../../lib/errors';
import { bnb } from '../../lib/format';
import type { Wallet } from '../../wallet/useWallet';
import { AddressDisplay } from '../ui/AddressDisplay';
import { Button, buttonClass } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { useToast } from '../ui/Toast';

export function WalletModal({ open, onClose, wallet }: { open: boolean; onClose: () => void; wallet: Wallet }) {
  const toast = useToast();
  return (
    <Modal open={open} onClose={onClose} title={wallet.isConnected ? 'Your wallet' : 'Connect a wallet'}>
      {wallet.isConnected ? (
        <div className="space-y-4">
          <AddressDisplay value={wallet.address} href={`${NETWORK.explorer}/address/${wallet.address}`} />
          <p className="text-sm text-muted">{wallet.wrongNetwork ? 'Wrong network' : NETWORK.name} · <span className="tabular-nums">{bnb(wallet.balance, 4)}</span></p>
          <Button variant="secondary" className="w-full" icon={<LogOut size={18} />} onClick={() => { wallet.disconnect(); onClose(); }}>Disconnect</Button>
        </div>
      ) : wallet.wallets.length ? (
        <ul className="space-y-2">
          {wallet.wallets.map((w) => (
            <li key={w.id}>
              <button
                type="button" disabled={wallet.isConnecting}
                className="flex w-full items-center gap-3 rounded-field border border-line p-3.5 text-sm font-medium transition hover:border-brand hover:bg-brand-soft disabled:opacity-50"
                onClick={async () => {
                  try { await wallet.connect(w.id); onClose(); }
                  catch (e) { toast(classifyError(e).kind === 'rejected' ? 'Connection request rejected.' : 'Could not connect. Unlock your wallet and try again.', 'error'); }
                }}
              >
                <WalletIcon size={20} aria-hidden /><span className="flex-1 text-left">{w.name}</span><ChevronRight size={18} className="text-muted" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="space-y-3 text-sm text-muted">
          <p>No wallet was detected in this browser. Install MetaMask or another EVM wallet, or open this page in your wallet app's browser.</p>
          <a href="https://metamask.io/download/" target="_blank" rel="noreferrer" className={buttonClass('primary', 'w-full')}>Get MetaMask</a>
        </div>
      )}
      <p className="mt-4 flex gap-2 text-xs leading-5 text-muted">
        <ShieldCheck size={16} className="mt-0.5 shrink-0" aria-hidden />
        BNBBlock never asks for your seed phrase or private key and does not custody your funds.
      </p>
    </Modal>
  );
}
