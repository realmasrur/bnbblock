import { bsc, bscTestnet } from 'viem/chains';

const env = import.meta.env;
const KEY = 'bnbblock.network';

function stored(): 'mainnet' | 'testnet' | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'mainnet' || v === 'testnet' ? v : null;
  } catch {
    return null;
  }
}

// The header selector wins; VITE_CHAIN is only the default for first-time visitors.
export const IS_MAINNET = (stored() ?? (env.VITE_CHAIN === 'mainnet' ? 'mainnet' : 'testnet')) === 'mainnet';

export type NetworkId = 'mainnet' | 'testnet';
export const NETWORK_OPTIONS: { id: NetworkId; chainId: number; label: string; hint: string }[] = [
  { id: 'testnet', chainId: 97, label: 'BSC Testnet', hint: 'Free test BNB. Safe for trying things out.' },
  { id: 'mainnet', chainId: 56, label: 'BSC Mainnet', hint: 'Real BNB. Transactions are permanent.' },
];

/** The wagmi config is built once at load, so switching reloads the page. Form data is not kept across the reload. */
export function setNetwork(id: NetworkId) {
  try { localStorage.setItem(KEY, id); } catch { /* storage blocked */ }
  window.location.reload();
}
export const TARGET_CHAIN = IS_MAINNET ? bsc : bscTestnet;

export const NETWORK = {
  chainId: TARGET_CHAIN.id,
  name: IS_MAINNET ? 'BNB Smart Chain' : 'BNB Smart Chain Testnet',
  explorer: IS_MAINNET ? 'https://bscscan.com' : 'https://testnet.bscscan.com',
  // Chainlink BNB/USD. Confirm both against docs.chain.link before deploying the factory.
  priceFeed: (IS_MAINNET
    ? '0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE'
    : '0x2514895c72f50D8bd4B4F9b1110F0D6bD2c97526') as `0x${string}`,
  factory: ((IS_MAINNET ? env.VITE_FACTORY_ADDRESS_MAINNET : env.VITE_FACTORY_ADDRESS_TESTNET || env.VITE_FACTORY_ADDRESS) || '') as `0x${string}` | '',
};

export const SERVICE_FEE_USD = 0.05;
export const TEMPLATE_NAME = 'BNBBlock Standard Fixed Supply v1';
export const SUPPORT_EMAIL = env.VITE_SUPPORT_EMAIL || 'support@example.com';
export const API_URL = env.VITE_API_URL || '';
export const DISCLAIMER =
  'Token creation does not include an audit, exchange listing, liquidity, marketing, or investment advice. You are responsible for your token, its distribution, and compliance with applicable laws.';
