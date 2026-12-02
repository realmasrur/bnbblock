export const truncate = (a: string) => (a ? `${a.slice(0, 4)}...${a.slice(-3)}` : '');
export const groupDigits = (d: string) => d.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const monogram = (symbol: string) => (symbol || 'MYT').slice(0, 3);

export function usd(v: number | null) {
  if (v === null) return 'Calculating…';
  if (v > 0 && v < 0.001) return '< $0.001';
  const s = v.toFixed(3);
  return `$${s.endsWith('0') ? s.slice(0, -1) : s}`;
}

export function bnb(v: number | null, digits = 6) {
  return v === null ? 'Calculating…' : `${v.toFixed(digits).replace(/\.?0+$/, '') || '0'} BNB`;
}
