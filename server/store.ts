import type { DeploymentRecord } from '../src/lib/types';

/** PLACEHOLDER: in-memory, lost on restart. Replace with a database (see schema.sql). */
const rows = new Map<string, DeploymentRecord>();

export const store = {
  upsert: async (r: DeploymentRecord) => void rows.set(r.txHash.toLowerCase(), r),
  byWallet: async (w: string) => [...rows.values()].filter((r) => r.wallet.toLowerCase() === w.toLowerCase()),
  byContract: async (a: string) => [...rows.values()].find((r) => r.contractAddress?.toLowerCase() === a.toLowerCase()) ?? null,
};
