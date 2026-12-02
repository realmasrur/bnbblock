export const factoryAbi = [
  {
    type: 'function', name: 'createToken', stateMutability: 'payable',
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'symbol', type: 'string' },
      { name: 'wholeSupply', type: 'uint256' },
      { name: 'recipient', type: 'address' },
      { name: 'burnable', type: 'bool' },
      { name: 'pausable', type: 'bool' },
    ],
    outputs: [{ name: 'token', type: 'address' }],
  },
  { type: 'function', name: 'quoteFee', stateMutability: 'view', inputs: [], outputs: [{ type: 'uint256' }] },
  {
    type: 'event', name: 'TokenCreated',
    inputs: [
      { name: 'token', type: 'address', indexed: true },
      { name: 'creator', type: 'address', indexed: true },
      { name: 'recipient', type: 'address', indexed: true },
      { name: 'feeWei', type: 'uint256', indexed: false },
    ],
  },
] as const;

export const priceFeedAbi = [
  {
    type: 'function', name: 'latestRoundData', stateMutability: 'view', inputs: [],
    outputs: [
      { name: 'roundId', type: 'uint80' },
      { name: 'answer', type: 'int256' },
      { name: 'startedAt', type: 'uint256' },
      { name: 'updatedAt', type: 'uint256' },
      { name: 'answeredInRound', type: 'uint80' },
    ],
  },
] as const;
