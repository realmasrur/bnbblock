/**
 * PLACEHOLDER: source verification through the Etherscan API V2 (chainid 56 / 97).
 * To implement:
 *  1. Read the TokenCreated log and constructor values from chain for `txHash`.
 *  2. ABI-encode (name, symbol, wholeSupply, recipient, creator, burnable, pausable).
 *  3. Submit the Hardhat standard-JSON input with action=verifysourcecode, using ETHERSCAN_API_KEY.
 *  4. Poll action=checkverifystatus and return "verified" only on a confirmed pass.
 * Check that your API plan covers the target chain.
 * Compilation needs no endpoint at runtime: the template is fixed and compiled with the factory.
 */
export async function POST() {
  return Response.json({ status: 'unavailable' });
}
