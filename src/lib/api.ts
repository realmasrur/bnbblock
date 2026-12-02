/**
 * Backend placeholders. With VITE_API_URL unset, records are kept in localStorage
 * and verification reports "unavailable" — it never pretends to have verified.
 */
import { API_URL } from '../config/chains';
import type { DeploymentRecord, VerificationStatus } from './types';

const KEY = 'bnbblock.deployments';

function readLocal(): DeploymentRecord[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { headers: { 'Content-Type': 'application/json' }, ...init });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<T>;
}

/** Insert or update by id. Always writes locally first so a backend outage loses nothing. */
export async function saveDeployment(record: DeploymentRecord) {
  try {
    localStorage.setItem(KEY, JSON.stringify([record, ...readLocal().filter((r) => r.id !== record.id)].slice(0, 50)));
  } catch { /* storage full or blocked */ }
  if (API_URL) await request('/deployments', { method: 'POST', body: JSON.stringify(record) }).catch(console.warn);
}

export async function listDeployments(wallet: string): Promise<DeploymentRecord[]> {
  if (API_URL) return request(`/deployments?wallet=${wallet}`);
  return readLocal().filter((r) => r.wallet.toLowerCase() === wallet.toLowerCase());
}

export async function getToken(address: string): Promise<DeploymentRecord | null> {
  if (API_URL) return request(`/tokens/${address}`);
  return readLocal().find((r) => r.contractAddress?.toLowerCase() === address.toLowerCase()) ?? null;
}

export async function requestVerification(txHash: string, chainId: number): Promise<VerificationStatus> {
  if (!API_URL) return 'unavailable';
  try {
    const { status } = await request<{ status: VerificationStatus }>('/verify', {
      method: 'POST', body: JSON.stringify({ txHash, chainId }),
    });
    return status;
  } catch {
    return 'unavailable';
  }
}
