// Serverless handler (Web Request/Response signature).
import { store } from '../../server/store';

const HASH = /^0x[0-9a-fA-F]{64}$/;
const ADDRESS = /^0x[0-9a-fA-F]{40}$/;

export async function GET(req: Request) {
  const wallet = new URL(req.url).searchParams.get('wallet') ?? '';
  if (!ADDRESS.test(wallet)) return Response.json({ error: 'Invalid wallet' }, { status: 400 });
  return Response.json(await store.byWallet(wallet));
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !HASH.test(body.txHash) || !ADDRESS.test(body.wallet) || ![56, 97].includes(body.chainId)) {
    return Response.json({ error: 'Invalid record' }, { status: 400 });
  }
  // TODO before production: client data is untrusted. Fetch the receipt for body.txHash and require
  // sender == body.wallet and a TokenCreated log from our factory; take contractAddress and status
  // from the chain. Rate limit, cap payload size, and sanitize SVG logos before serving them.
  await store.upsert(body);
  return Response.json({ ok: true });
}
