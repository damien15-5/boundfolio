# Mock-only Base Sepolia deployment recipe

No Base Sepolia deployment has been made. These unrestricted synthetic contracts are not production safe. Never use real assets or mainnet. The web client and deploy.mjs are Anvil-only.

1. Obtain free Base Sepolia test ETH from a legitimate faucet for a dedicated test account. Complete any captcha yourself; do not bypass it. No faucet was attempted. Store an encrypted Foundry keystore outside the repository. Never commit key material. Set RPC_URL to a trusted Base Sepolia RPC and ACCOUNT to the keystore account name; keep credentials out of tracked files.
2. From app/contracts, verify `cast chain-id --rpc-url "$RPC_URL"` returns 84532. Verify the account with `cast wallet address --account "$ACCOUNT"` and check its balance. Run `forge build`.
3. Replace the placeholders with public addresses from earlier steps. Use the dedicated test address as OWNER_ADDRESS. Check the chain and arguments before broadcasting; follow the keystore prompt.

```sh
forge create src/Boundfolio.sol:MockAsset --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast --constructor-args 'Demo USD' dUSD false
forge create src/Boundfolio.sol:MockAsset --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast --constructor-args 'Northstar Cloud' NTHc true
forge create src/Boundfolio.sol:MockAsset --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast --constructor-args 'Meridian Devices' MRDc true
forge create src/Boundfolio.sol:MockAsset --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast --constructor-args 'Atlas Software' ATLc true
forge create src/Boundfolio.sol:MockOracle --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast
forge create src/Boundfolio.sol:DemoExchange --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast --constructor-args ORACLE_ADDRESS CASH_ADDRESS
forge create src/Boundfolio.sol:Boundfolio --rpc-url "$RPC_URL" --account "$ACCOUNT" --broadcast --constructor-args OWNER_ADDRESS CASH_ADDRESS ORACLE_ADDRESS EXCHANGE_ADDRESS '[ASSET1_ADDRESS,ASSET2_ADDRESS,ASSET3_ADDRESS]'
```

4. Initialize oracle quotes, eligibility, balances and approvals following deploy.mjs, using `cast send --account "$ACCOUNT"` on chain 84532. Mint and seed only these mock contracts. The Anvil client cannot run unmodified against Sepolia. Do not claim deployment until transactions and addresses are verified.
