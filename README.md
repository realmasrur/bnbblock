# BNBBlock — Create Token

React + TypeScript + Tailwind CSS v4, wagmi + viem, Lucide icons.

## Run
    npm install
    cp .env.example .env
    npm run dev

## Deploy the factory (BSC Testnet)
Fund a throwaway deployer with test BNB, set DEPLOYER_PRIVATE_KEY and TREASURY_ADDRESS in `.env`, then:

    npm run contracts:compile
    npm run contracts:deploy:testnet

Copy the printed address into `VITE_FACTORY_ADDRESS_TESTNET` in `.env` and restart the dev server.

## Switch to Mainnet
Deploy a mainnet factory (`--network bsc`) and set `VITE_FACTORY_ADDRESS_MAINNET`. Users pick Testnet or Mainnet in the header selector; `VITE_CHAIN` only sets the default.

## How the fee works
The user signs one transaction to `BNBBlockTokenFactory.createToken`. The factory converts $0.05 to BNB
with the Chainlink BNB/USD feed, creates the token, forwards the fee to the treasury and refunds any excess.
Gas is paid by the user to the network. If anything reverts, the service fee is not taken (gas still is).

## Structure
    src/config      network switch, ABIs, constants
    src/wallet      wagmi config and useWallet (connect, switch, watch asset)
    src/hooks       useCostEstimate (live fees), useDeployToken (status machine)
    src/lib         validation, formatting, errors, API client
    src/components  ui/ (primitives), layout/, token/
    src/steps       Details, Supply, Review, Deploy (success and failure included)
    src/pages       Onboarding, My Tokens, token page, Docs, Security Scan stub
    contracts       token template and factory
    api, server     serverless placeholders and SQL schema

## Before production
- Run `npm run build` and test every state on testnet.
- Write contract tests and get an independent review of both contracts.
- Confirm the Chainlink feed addresses and the staleness window on each network.
- Finish `api/verify.ts`, on-chain validation in `api/deployments`, and a real database.
- Set a real support email.
- Use a paid or dedicated RPC endpoint.
- Only token pages with a backend are visible to other people; without one they exist in the creator's browser.
- Review the logo: it is close to BNB Chain's own mark.
