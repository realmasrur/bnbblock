export type FailureKind = 'rejected' | 'funds' | 'network' | 'chain' | 'reverted' | 'unknown';

export function classifyError(err: unknown): { kind: FailureKind; message: string } {
  const e = err as { code?: number; name?: string; shortMessage?: string; message?: string; cause?: unknown };
  const text = `${e?.name} ${e?.shortMessage} ${e?.message} ${String(e?.cause ?? '')}`.toLowerCase();
  if (e?.code === 4001 || /user rejected|user denied|rejected the request/.test(text))
    return { kind: 'rejected', message: 'You rejected the signature request. Nothing was sent.' };
  if (/insufficient funds|exceeds the balance/.test(text))
    return { kind: 'funds', message: 'Your wallet needs enough BNB to cover the network fee and service fee.' };
  if (/chain mismatch|chainmismatch|wrong network|does not match the target chain/.test(text))
    return { kind: 'chain', message: 'Your wallet is on the wrong network.' };
  if (/revert/.test(text)) return { kind: 'reverted', message: 'The transaction would revert, so no token was created.' };
  if (/network|fetch|timeout|timed out|http request/.test(text))
    return { kind: 'network', message: 'We could not reach the network.' };
  return { kind: 'unknown', message: e?.shortMessage || 'Something went wrong. Please try again.' };
}
