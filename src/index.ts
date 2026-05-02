/**
 * @vaultnex-xyz/format-utils
 * Display formatters for Web3 UIs
 */

export function formatTokenAmount(
  amount: bigint | number | string,
  decimals: number,
  options: { precision?: number } = {},
): string {
  const { precision = 4 } = options;

  let big: bigint;
  if (typeof amount === 'string') big = BigInt(amount);
  else if (typeof amount === 'number') big = BigInt(Math.floor(amount));
  else big = amount;

  const divisor = BigInt(10) ** BigInt(decimals);
  const whole = big / divisor;
  const fraction = big % divisor;

  if (precision === 0) return whole.toString();

  const fractionStr = fraction
    .toString()
    .padStart(decimals, '0')
    .slice(0, precision);
  return `${whole}.${fractionStr}`;
}

export function formatUsd(
  value: number,
  options: { compact?: boolean } = {},
): string {
  const { compact = false } = options;

  if (compact && Math.abs(value) >= 1_000_000)
    return `$${(value / 1_000_000).toFixed(2)}M`;
  if (compact && Math.abs(value) >= 1_000)
    return `$${(value / 1_000).toFixed(2)}K`;

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Math.abs(value) < 1 ? 4 : 2,
    maximumFractionDigits: Math.abs(value) < 1 ? 6 : 2,
  }).format(value);
}

export function formatPercentChange(
  change: number,
  options: { precision?: number } = {},
): string {
  const { precision = 2 } = options;
  const sign = change >= 0 ? '+' : '';
  return `${sign}${(change * 100).toFixed(precision)}%`;
}

export function truncateAddress(
  address: string,
  options: { prefix?: number; suffix?: number } = {},
): string {
  const { prefix = 4, suffix = 4 } = options;
  const startLen = prefix + 2;
  if (address.length <= startLen + suffix) return address;
  return `${address.slice(0, startLen)}...${address.slice(-suffix)}`;
}

export function formatRelativeTime(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 0) return 'in the future';
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}
