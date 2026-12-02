import { useCallback, useRef, useState } from 'react';
import { parseEventLogs } from 'viem';
import { usePublicClient, useWalletClient } from 'wagmi';
import { factoryAbi } from '../config/abi';
import { NETWORK, TARGET_CHAIN } from '../config/chains';
import { requestVerification, saveDeployment } from '../lib/api';
import { classifyError, type FailureKind } from '../lib/errors';
import type { DeployStatus, DeploymentRecord, TokenForm, VerificationStatus } from '../lib/types';

export interface Deployment {
  status: DeployStatus;
  prepared: boolean;
  txHash: string | null;
  contractAddress: string | null;
  verification: VerificationStatus;
  error: { kind: FailureKind; message: string } | null;
}

const initial: Deployment = {
  status: 'idle', prepared: false, txHash: null, contractAddress: null, verification: 'not_started', error: null,
};

export function useDeployToken() {
  const client = usePublicClient({ chainId: TARGET_CHAIN.id });
  const { data: wallet } = useWalletClient();
  const [state, setState] = useState<Deployment>(initial);
  const record = useRef<DeploymentRecord | null>(null);
  const busy = useRef(false);

  const patch = (p: Partial<Deployment>) => setState((s) => ({ ...s, ...p }));
  const persist = (p: Partial<DeploymentRecord>) => {
    if (!record.current) return;
    record.current = { ...record.current, ...p };
    void saveDeployment(record.current);
  };

  /** Waits for an already-submitted hash. Safe to call again after a network error. */
  const confirm = useCallback(async (hash: `0x${string}`) => {
    patch({ status: 'confirming', error: null });
    try {
      let cancelled = false;
      const receipt = await client!.waitForTransactionReceipt({
        hash,
        timeout: 180_000,
        onReplaced: (r) => {
          cancelled = r.reason !== 'repriced';
          patch({ txHash: r.transaction.hash });
          persist({ txHash: r.transaction.hash });
        },
      });
      const [event] = parseEventLogs({ abi: factoryAbi, eventName: 'TokenCreated', logs: receipt.logs });
      if (cancelled || receipt.status !== 'success' || !event) {
        persist({ status: 'failed' });
        patch({
          status: 'failed',
          error: { kind: 'reverted', message: cancelled ? 'The transaction was cancelled or replaced in your wallet.' : 'The transaction reverted. No token was created.' },
        });
        return;
      }
      const contractAddress = event.args.token;
      persist({ status: 'success', contractAddress });
      patch({ status: 'success', contractAddress, verification: 'pending' });
      patch({ verification: await requestVerification(receipt.transactionHash, NETWORK.chainId) });
    } catch {
      // The transaction may still confirm, so we must not offer to send a second one.
      patch({
        status: 'network_error',
        error: { kind: 'network', message: 'Your transaction was submitted, but we could not confirm it yet. Check again before deploying another.' },
      });
    }
  }, [client]);

  const deploy = useCallback(async (form: TokenForm, account: string) => {
    if (busy.current) return;
    busy.current = true;
    record.current = null;
    setState({ ...initial, status: 'awaiting_signature' });
    try {
      if (!NETWORK.factory) throw new Error('Factory address is not configured for this network.');
      if (!client || !wallet) throw new Error('Wallet is not ready. Reconnect and try again.');
      const recipient = (form.useConnectedWallet ? account : form.recipient) as `0x${string}`;
      const feeWei = await client.readContract({ address: NETWORK.factory, abi: factoryAbi, functionName: 'quoteFee' });
      // 2% headroom for price movement; the factory refunds anything above the exact fee.
      const { request } = await client.simulateContract({
        address: NETWORK.factory, abi: factoryAbi, functionName: 'createToken', account: account as `0x${string}`,
        args: [form.name.trim(), form.symbol, BigInt(form.supply), recipient, form.burnable, form.pausable],
        value: (feeWei * 102n) / 100n,
      });
      patch({ prepared: true });
      const hash = await wallet.writeContract(request);

      const { useConnectedWallet: _unused, ...token } = form;
      record.current = {
        id: hash, wallet: account, token: { ...token, recipient, decimals: 18 }, txHash: hash,
        contractAddress: null, chainId: NETWORK.chainId, createdAt: new Date().toISOString(), status: 'submitted',
      };
      persist({});
      patch({ status: 'submitted', txHash: hash });
      await confirm(hash);
    } catch (err) {
      const error = classifyError(err);
      patch({ status: error.kind === 'network' ? 'network_error' : 'failed', error });
    } finally {
      busy.current = false;
    }
  }, [client, wallet, confirm]);

  const reset = useCallback(() => { record.current = null; setState(initial); }, []);
  const recheck = useCallback(() => { if (state.txHash) void confirm(state.txHash as `0x${string}`); }, [state.txHash, confirm]);

  return { ...state, deploy, recheck, reset };
}
