import { createConfig, http } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { TARGET_CHAIN } from '../config/chains';

// EIP-6963 discovery lists each installed wallet; injected() is the fallback.
export const wagmiConfig = createConfig({
  chains: [TARGET_CHAIN],
  connectors: [injected()],
  transports: { [TARGET_CHAIN.id]: http() } as Record<number, ReturnType<typeof http>>,
});
