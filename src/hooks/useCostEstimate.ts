import { useEffect, useState } from 'react';
import { formatEther } from 'viem';
import { usePublicClient } from 'wagmi';
import { factoryAbi, priceFeedAbi } from '../config/abi';
import { NETWORK, SERVICE_FEE_USD, TARGET_CHAIN } from '../config/chains';
import type { TokenForm } from '../lib/types';

export interface CostEstimate {
  bnbUsd: number | null;
  serviceFeeBnb: number | null;
  networkFeeBnb: number | null;
  networkFeeUsd: number | null;
  totalUsd: number | null;
  /** null while unknown */
  insufficient: boolean | null;
  updatedAt: Date | null;
}

const unknown: CostEstimate = {
  bnbUsd: null, serviceFeeBnb: null, networkFeeBnb: null, networkFeeUsd: null,
  totalUsd: null, insufficient: null, updatedAt: null,
};

/** Reads price, fee quote, gas and gas price from chain every 15s. Never substitutes a made-up value. */
export function useCostEstimate(form: TokenForm, account: string, balance: number | null, enabled: boolean) {
  const client = usePublicClient({ chainId: TARGET_CHAIN.id });
  const [cost, setCost] = useState<CostEstimate>(unknown);
  const { name, symbol, supply, burnable, pausable } = form;
  const recipient = form.useConnectedWallet ? account : form.recipient;

  useEffect(() => {
    setCost(unknown);
    if (!enabled || !client) return;
    let live = true;

    async function run() {
      const [round, gasPrice] = await Promise.allSettled([
        client!.readContract({ address: NETWORK.priceFeed, abi: priceFeedAbi, functionName: 'latestRoundData' }),
        client!.getGasPrice(),
      ]);
      const bnbUsd = round.status === 'fulfilled' && round.value[1] > 0n ? Number(round.value[1]) / 1e8 : null;

      let feeWei: bigint | null = null;
      let gas: bigint | null = null;
      if (NETWORK.factory && account && supply && recipient) {
        try {
          feeWei = await client!.readContract({ address: NETWORK.factory, abi: factoryAbi, functionName: 'quoteFee' });
          gas = await client!.estimateContractGas({
            address: NETWORK.factory, abi: factoryAbi, functionName: 'createToken', account: account as `0x${string}`,
            args: [name.trim(), symbol, BigInt(supply), recipient as `0x${string}`, burnable, pausable],
            value: (feeWei * 102n) / 100n,
          });
        } catch { /* e.g. not enough BNB to simulate: leave as unknown */ }
      }
      if (!live) return;

      const networkFeeBnb = gas !== null && gasPrice.status === 'fulfilled' ? Number(formatEther(gas * gasPrice.value)) : null;
      const serviceFeeBnb = feeWei !== null ? Number(formatEther(feeWei)) : bnbUsd ? SERVICE_FEE_USD / bnbUsd : null;
      const networkFeeUsd = networkFeeBnb !== null && bnbUsd ? networkFeeBnb * bnbUsd : null;
      let insufficient: boolean | null = null;
      if (balance !== null && serviceFeeBnb !== null) {
        if (networkFeeBnb !== null) insufficient = balance < serviceFeeBnb * 1.02 + networkFeeBnb * 1.1;
        else if (balance <= serviceFeeBnb) insufficient = true;
      }
      setCost({
        bnbUsd, serviceFeeBnb, networkFeeBnb, networkFeeUsd,
        totalUsd: networkFeeUsd !== null ? SERVICE_FEE_USD + networkFeeUsd : null,
        insufficient, updatedAt: new Date(),
      });
    }

    const safeRun = () => run().catch(console.warn);
    safeRun();
    const timer = setInterval(safeRun, 15_000);
    return () => { live = false; clearInterval(timer); };
  }, [client, enabled, account, balance, name, symbol, supply, recipient, burnable, pausable]);

  return cost;
}
