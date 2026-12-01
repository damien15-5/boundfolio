# Boundfolio

Boundfolio is an independent, unaudited **local prototype** for a personal stock-index mandate. Choose a synthetic theme universe, exclusions, a per-name cap and a minimum cash reserve. A deterministic research screen explains the proposed equal-weight basket, cites B20 documentation, separates facts, assumptions and opinion, and refuses an infeasible request. Approve the mandate on Anvil; then deposit a synthetic basket and try a permitted and an overweight rebalance.

This is not affiliated with or endorsed by Coinbase, Base or any public company. There are **no real stocks, funds, B20 contracts, live exchange, testnet deployment or production compliance system** in this build. Synthetic names are not company research. The assistant is a deterministic template, not an LLM or a live stock research service. Tokenized stocks are certificates, not direct shares; they do not confer issuer voting rights. NAV is a reference, not an execution quote. Not investment advice.

## Run locally

Requires Node 24, npm, Foundry (including Anvil), and Chrome for the browser walkthrough. Run only on a trusted machine; the demo RPC has unlocked accounts and must never be exposed to the internet. The commands below do not use a wallet key or funds.

```bash
export PATH="$HOME/.foundry/bin:$HOME/.local/bin:$PATH"
cd app/web && npm ci && cd ../..
cd app/contracts && forge build && cd ../..
mkdir -p .secrets && chmod 700 .secrets
anvil --silent --host 127.0.0.1 > .secrets/anvil.log 2>&1 &
node app/scripts/deploy.mjs
cd app/web && npm run dev
```

Open http://127.0.0.1:5173. Enable the clearly labelled demo location override if the IP lookup is unavailable, then choose **Build your mandate**. With the default 45% maximum and 10% cash, build the proposal, attest, approve, open the vault, deposit, rebalance, and try the overweight transaction, then update the mock multiplier to see share-equivalent units and reference value change. The button for US simulation is in the footer. An actual US IP hint blocks transactions even when demo mode is enabled. This location hint uses `ipapi.co` directly from the browser, which receives the visitor's IP; a failed lookup blocks transactions unless the explicit local demo override is used. Never treat that override or the mock administrator as production eligibility verification.

To reset the walkthrough while Anvil is running, run `node app/scripts/deploy.mjs` again and reload the page. It deploys new contracts and writes addresses and ABIs to `app/web/public/`. Current local addresses are in [deployment.json](app/web/public/deployment.json); they only exist for the lifetime of this Anvil process. No network or permanent deployment is implied.

## Verify

```bash
export PATH="$HOME/.foundry/bin:$HOME/.local/bin:$PATH"
cd app/contracts && forge test -vv && cd ../..
cd app/web && npm run build && cd ../..
# With Anvil and Vite running, deploy a fresh set, then run the browser flow:
node app/scripts/deploy.mjs
node app/scripts/demo.mjs
node app/scripts/stale-shot.mjs
```

The browser script sends actual local-chain transactions and saves screenshots under `demo/`. The stale script advances **local chain time** by 36 hours; redeploy to get fresh mock quotes. Screenshots are evidence of a local synthetic demo, not of a public deployment. Forge tests cover the happy path, overweight and unavailable/policy rejection, revoked eligibility, stale NAV, multiplier change, exclusions, reserve and pause.

## Design and boundaries

A single-owner vault records an allowlist, maximum weight and cash minimum. An admin-controlled eligibility flag and a user-supplied non-US/18+ attestation gate approval, deposit and rebalance. A trusted, prefunded mock exchange moves actual mock tokens atomically; after the swap the vault checks all holdings against the approved mandate, reference value and staleness. Any failure reverts the whole transaction. The owner can withdraw all mock assets without an eligibility or NAV check, though a paused/blocked mock token can still prevent withdrawal. The UI tracks chain values and applies `token balance × current multiplier × underlying reference price` to each holding; it shows the oldest mock oracle timestamp. The example mock prices are per underlying share-equivalent. The 36-hour heartbeat is illustrative; it is not a market calendar.

The contract is deliberately **not production safe**: mock token minting, prices, multipliers and policy controls are unrestricted, and the demo exchange and compliance admin are trusted. The local browser account is unlocked; client-side location checks and self-attestation can be bypassed, and the local admin can grant eligibility without checking location. IP checks are not VPN-proof. Real deployment requires an independently operated eligibility service and on-chain authorization, proper wallet signatures, production B20 interfaces and address discovery, asset policy checks, reliable oracles and market-calendar handling, actual execution venues and slippage protection, secure access control, multi-user accounting, audits and jurisdiction-specific legal review. The vault has one owner and one initial deposit; its `shares` value is internal accounting, not a transferable token. Price changes can cause a holding to drift outside a mandate until an admissible rebalance is possible. A paused asset can block exit. No real-money use is supported.

The feasible-basket test intentionally requires the selected names to fill the **non-reserve target** at the configured cap; it refuses rather than silently increasing cash beyond that target. The on-chain cash parameter itself is a minimum. The demo flags a synthetic unavailable semiconductor name; it does not query the Coinbase token list. It is not a live AI research agent.

Bitwise/Glider model portfolios are a useful baseline; Boundfolio's proposed distinction is an individual's enforceable exclusions, cap and cash floor, plus an explicit gap and refusal. This is a prototype claim, not a comparison of live products or investment performance.

## Submission

See [DEMO-SCRIPT.md](DEMO-SCRIPT.md), [FORM-DRAFT.md](FORM-DRAFT.md), [X-DRAFT.md](X-DRAFT.md) and [STATUS.md](STATUS.md). The public repository is https://github.com/damien15-5/boundfolio. No post, submission, or public-chain deployment has been made. See the [mock-only Base Sepolia recipe](app/scripts/deploy-sepolia.md). MIT licensed.
