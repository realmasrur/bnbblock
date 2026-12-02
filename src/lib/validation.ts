import { isAddress } from 'viem';
import type { TokenForm } from './types';

// Product limit; keeps supply * 10^18 far below uint256 and readable in wallets.
export const MAX_SUPPLY = 10n ** 15n;
export const LIMITS = { name: 40, symbolMin: 2, symbolMax: 11, description: 500, logoBytes: 1024 * 1024 };

export type Errors = Partial<Record<keyof TokenForm, string>>;

export const cleanSymbol = (v: string) => v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, LIMITS.symbolMax);

/** Accepts typed or pasted text. Returns null for anything that is not a plain whole number (e.g. 1e9, 1.5, -1). */
export function cleanSupply(v: string): string | null {
  const raw = v.replace(/[,\s]/g, '');
  if (!/^\d*$/.test(raw)) return null;
  return raw.replace(/^0+(?=\d)/, '').slice(0, 19);
}

export function isValidUrl(v: string) {
  try {
    const u = new URL(v);
    return (u.protocol === 'https:' || u.protocol === 'http:') && u.hostname.includes('.');
  } catch {
    return false;
  }
}

export function validateDetails(f: TokenForm): Errors {
  const e: Errors = {};
  const name = f.name.trim();
  if (!name) e.name = 'Enter a token name.';
  else if (name.length > LIMITS.name) e.name = `Use ${LIMITS.name} characters or fewer.`;
  if (!f.symbol) e.symbol = 'Enter a token symbol.';
  else if (!/^[A-Z0-9]{2,11}$/.test(f.symbol)) e.symbol = 'Use 2–11 letters or numbers.';
  if (f.website && !isValidUrl(f.website)) e.website = 'Enter a full URL, such as https://yourproject.com';
  if (f.description.length > LIMITS.description) e.description = `Use ${LIMITS.description} characters or fewer.`;
  return e;
}

export function validateSupply(f: TokenForm): Errors {
  const e: Errors = {};
  if (!f.supply) e.supply = 'Enter the total supply.';
  else if (!/^\d+$/.test(f.supply) || BigInt(f.supply) <= 0n) e.supply = 'Total supply must be a whole number greater than 0.';
  else if (BigInt(f.supply) > MAX_SUPPLY) e.supply = 'Maximum supply is 1,000,000,000,000,000.';
  if (!f.useConnectedWallet) {
    if (!isAddress(f.recipient)) e.recipient = 'Enter a valid EVM address (0x followed by 40 hex characters).';
    else if (/^0x0{40}$/i.test(f.recipient)) e.recipient = 'The zero address cannot receive tokens.';
  }
  return e;
}

export const isEmpty = (e: Errors) => Object.keys(e).length === 0;
