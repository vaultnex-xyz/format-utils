# @vaultnex-xyz/format-utils

Display formatters for Web3 UIs — token amounts, USD values, addresses, and relative time.

## Installation

```bash
npm install @vaultnex-xyz/format-utils
```

## Usage

```typescript
import {
  formatTokenAmount,
  formatUsd,
  formatPercentChange,
  truncateAddress,
  formatRelativeTime,
} from '@vaultnex-xyz/format-utils';

// Format token amounts from raw on-chain values
formatTokenAmount(1_000_000n, 6);              // "1.0000"   (USDC: 6 decimals)
formatTokenAmount('1500000000000000000', 18);  // "1.5000"   (ETH: 18 decimals)
formatTokenAmount(2_500_000n, 6, { precision: 2 }); // "2.50"

// Format USD values
formatUsd(1234.56);                  // "$1,234.56"
formatUsd(0.000123);                 // "$0.000123"
formatUsd(1_250_000, { compact: true }); // "$1.25M"

// Format percent change (input: decimal, e.g. 0.05 = 5%)
formatPercentChange(0.0523);   // "+5.23%"
formatPercentChange(-0.012);   // "-1.20%"

// Truncate wallet addresses
truncateAddress('0x742d35Cc6634C0532925a3b8D4C9C6f3b5b5e1a2');
// "0x742d...e1a2"

truncateAddress('0x742d35Cc6634C0532925a3b8D4C9C6f3b5b5e1a2', { prefix: 6, suffix: 6 });
// "0x742d35...5e1a2"

// Relative time display
formatRelativeTime(new Date(Date.now() - 30_000));  // "30s ago"
formatRelativeTime(new Date(Date.now() - 90_000));  // "1m ago"
formatRelativeTime(new Date(Date.now() - 7200_000)); // "2h ago"
```

## License

MIT — see [LICENSE](./LICENSE)
