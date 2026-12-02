require('@nomicfoundation/hardhat-ethers');
try { process.loadEnvFile(); } catch { /* no .env file */ }

const accounts = process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [];

module.exports = {
  solidity: { version: '0.8.26', settings: { optimizer: { enabled: true, runs: 200 }, evmVersion: 'paris' } },
  networks: {
    bscTestnet: { url: 'https://data-seed-prebsc-1-s1.bnbchain.org:8545', chainId: 97, accounts },
    bsc: { url: 'https://bsc-dataseed.bnbchain.org', chainId: 56, accounts },
  },
};
