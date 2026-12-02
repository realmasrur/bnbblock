import { monogram } from '../../lib/format';

export function TokenAvatar({ logo, symbol, size = 'size-14' }: { logo: string | null; symbol: string; size?: string }) {
  return logo ? (
    <img src={logo} alt="Token logo" className={`${size} shrink-0 rounded-full border border-line object-cover`} />
  ) : (
    <span aria-hidden className={`${size} flex shrink-0 items-center justify-center rounded-full border border-brand/40 bg-brand-soft text-sm font-bold`}>
      {monogram(symbol)}
    </span>
  );
}
