import { store } from '../../server/store';

export async function GET(req: Request) {
  const address = new URL(req.url).pathname.split('/').pop() ?? '';
  return Response.json(await store.byContract(address));
}
