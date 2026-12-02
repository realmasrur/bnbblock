// Run once per network by BNBBlock (not by end users).
const hre = require('hardhat');

async function main() {
  const testnet = hre.network.config.chainId === 97;
  const feed = process.env.PRICE_FEED_ADDRESS ||
    (testnet ? '0x2514895c72f50D8bd4B4F9b1110F0D6bD2c97526' : '0x0567F2323251f0Aab15c8dFb1967E4e8A7D42aeE');
  const treasury = process.env.TREASURY_ADDRESS;
  if (!treasury) throw new Error('Set TREASURY_ADDRESS');
  const maxAge = testnet ? 86400 : 3600;
  const factory = await (await hre.ethers.getContractFactory('BNBBlockTokenFactory')).deploy(feed, treasury, maxAge);
  await factory.waitForDeployment();
  console.log('VITE_FACTORY_ADDRESS=' + (await factory.getAddress()));
  console.log('Quote (wei):', (await factory.quoteFee()).toString());
}

main().catch((e) => { console.error(e); process.exit(1); });
