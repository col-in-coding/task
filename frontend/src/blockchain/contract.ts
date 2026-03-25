import { createPublicClient, createWalletClient, http, type Address, defineChain } from 'viem';
import { mainnet, sepolia } from 'viem/chains';
import { CHAIN_ID, CONTRACT_ADDRESS, ANVIL_RPC_URL } from './config';

/** Anvil local chain definition */
const anvil = defineChain({
  id: 31337,
  name: 'Anvil',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: [ANVIL_RPC_URL] },
  },
});

const chain = CHAIN_ID === 1 ? mainnet : CHAIN_ID === 31337 ? anvil : sepolia;
export { chain };

const rpcUrl = CHAIN_ID === 31337 ? ANVIL_RPC_URL : undefined; // undefined = use chain default

export const publicClient = createPublicClient({
  chain,
  transport: http(rpcUrl),
});

/**
 * Placeholder ABI – replace with your contract ABI from Swagger/artifact.
 * Example: read balance, and a write (e.g. transfer).
 */
export const EXAMPLE_ABI = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ type: 'uint256' }],
  },
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ type: 'bool' }],
  },
] as const;

export async function readBalance(account: Address): Promise<bigint> {
  if (!CONTRACT_ADDRESS) return 0n;
  return publicClient.readContract({
    address: CONTRACT_ADDRESS,
    abi: EXAMPLE_ABI,
    functionName: 'balanceOf',
    args: [account],
  });
}

export async function writeTransfer(
  walletClient: ReturnType<typeof createWalletClient>,
  account: Address,
  to: Address,
  amount: bigint
) {
  if (!CONTRACT_ADDRESS) throw new Error('Contract address not set');
  return walletClient.writeContract({
    address: CONTRACT_ADDRESS,
    abi: EXAMPLE_ABI,
    functionName: 'transfer',
    args: [to, amount],
    account,
    chain,
  });
}
