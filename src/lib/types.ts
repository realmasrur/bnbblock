export interface TokenForm {
  name: string;
  symbol: string;
  logo: string | null; // data URL
  website: string;
  description: string;
  supply: string; // digits only
  useConnectedWallet: boolean;
  recipient: string;
  burnable: boolean;
  pausable: boolean;
}

export const emptyForm: TokenForm = {
  name: '', symbol: '', logo: null, website: '', description: '',
  supply: '', useConnectedWallet: true, recipient: '', burnable: false, pausable: false,
};

export type DeployStatus =
  | 'idle' | 'awaiting_signature' | 'submitted' | 'confirming' | 'success' | 'failed' | 'network_error';

export type VerificationStatus = 'not_started' | 'pending' | 'verified' | 'unavailable' | 'failed';

export interface DeploymentRecord {
  id: string;
  wallet: string;
  token: Omit<TokenForm, 'useConnectedWallet'> & { decimals: 18 };
  txHash: string;
  contractAddress: string | null;
  chainId: number;
  createdAt: string;
  status: DeployStatus;
}
