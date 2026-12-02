import { formatEther } from 'viem';
import { useAccount, useBalance, useConnect, useDisconnect, useSwitchChain, useWalletClient } from 'wagmi';
import { NETWORK, TARGET_CHAIN } from '../config/chains';

/** The app's only view of the wallet. Keys never leave the wallet; we only request signatures. */
export function useWallet() {
  const { address, chainId, isConnected } = useAccount();
  const { connectors, connectAsync, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChainAsync, isPending: isSwitching } = useSwitchChain();
  const { data: balance } = useBalance({ address, chainId: TARGET_CHAIN.id, query: { refetchInterval: 15_000 } });
  const { data: client } = useWalletClient();

  // Hide the generic "Injected" entry when named wallets were discovered.
  const named = connectors.filter((c) => c.id !== 'injected');
  const list = named.length ? named : connectors;
  const hasProvider = typeof window !== 'undefined' && ('ethereum' in window || named.length > 0);

  return {
    address: address ?? '',
    isConnected,
    isConnecting,
    isSwitching,
    wrongNetwork: isConnected && chainId !== NETWORK.chainId,
    balance: balance ? Number(formatEther(balance.value)) : null,
    wallets: hasProvider ? list.map((c) => ({ id: c.uid, name: c.id === 'injected' ? 'Browser wallet' : c.name })) : [],
    connect: async (id: string) => {
      const connector = list.find((c) => c.uid === id);
      if (connector) await connectAsync({ connector });
    },
    disconnect: () => disconnect(),
    // wagmi adds the chain to the wallet first if it is missing.
    switchNetwork: async () => { await switchChainAsync({ chainId: TARGET_CHAIN.id }); },
    watchToken: async (token: { address: string; symbol: string; image?: string }) => {
      if (!client) throw new Error('Connect your wallet first.');
      return client.watchAsset({
        type: 'ERC20',
        // EIP-747 caps symbols at 11 characters; data URLs are not accepted as images.
        options: { address: token.address, symbol: token.symbol, decimals: 18, image: token.image },
      });
    },
  };
}

export type Wallet = ReturnType<typeof useWallet>;
