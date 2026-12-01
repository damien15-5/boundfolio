# Boundfolio status — 1 Dec 2026

Boundfolio is an independent **local prototype** for the Programmable Stock Markets track. It demonstrates a personalized, permission-bounded index with mock assets and an equal-weight, deterministic research template. It is not a live B20 integration, an AI research service, a public deployment, or a production-ready compliance system.

## Built and verified

- Foundry mock assets, mutable mock reference oracle, synthetic exchange, and single-owner mandate vault; on-chain max weight, inclusion, cash reserve, freshness and admin eligibility checks.
- React/Vite interface with preferences, a refused non-reserve target, sourced context, an explicitly unavailable synthetic name, approval, local deposit and rebalance, on-chain overweight rejection, US simulation, visible mock multiplier update and reference-value holdings, and stale-NAV warning.
- `forge test`: **11 passed, 0 failed**. Browser automation completed approval, initial deposit, permissible rebalance and a reverted overweight transaction on actual Anvil. A separate browser capture advanced Anvil's clock to show stale NAV. Vite production build passed.
- Genuine local screenshots in `demo/`: home, mandate, refused constraint, proposal/unavailable name, approval, holdings, successful rebalance, rejected overweight, US blocked, stale NAV, and multiplier update. Screenshots were inspected. `demo/boundfolio-silent.mp4` is an 84-second silent slideshow of these captured local screens; it has not been uploaded.
- Local deployment addresses are in `app/web/public/deployment.json`. They are ephemeral and only valid for the current local Anvil process. Public repository: https://github.com/damien15-5/boundfolio. No Base Sepolia or mainnet deployment, faucet attempt, real funds, public post, video upload or form submission.

## Limitations / remaining work

- This is not an eligible production trading service: IP hint and self-attestation are bypassable, demo override is intentionally local, and a trusted admin grants the contract eligibility flag. A proper eligibility service and contract authorization are needed. The IP provider sees the browser's IP. US persons must not use trading features.
- Synthetic tokens, mutable oracle and exchange have unrestricted controls; there are no live B20 assets or live Coinbase token-list queries. Mock exchange liquidity and prices are not executable markets. Build actual integrations, accurate market-calendar freshness, safeguards and undergo a security and legal review before real use.
- Single owner, one initial deposit, nontransferable internal accounting; mock exit can fail when a token is paused. The research output is a static template with source links, not an autonomous research assistant. A mock-only Base Sepolia deployment recipe is included; it requires a faucet-funded test account and manual initialization.
- Activity feed is per browser session; contract events are on-chain. A fresh local deployment resets the demo state. No public demo link exists yet.

## Next steps for Damien

1. Run the README setup; rehearse `DEMO-SCRIPT.md` and add narration or record a fresh 60–90 second demo; the local silent slideshow can serve as a starting point. Review the public repository and decide whether to publish hosting; do not expose the unlocked Anvil endpoint publicly.
2. Review contest eligibility and official terms personally. If a public testnet demo is desired, obtain free Base Sepolia test ETH from a legitimate faucet, follow the mock-only recipe in `app/scripts/deploy-sepolia.md`, and verify addresses and transactions. No faucet has been attempted.
3. Post a demo video from @EDamien69908 tagging @buildonbase, using `X-DRAFT.md` as a starting point. Add the actual post, video, demo and repo URLs to `FORM-DRAFT.md`, inspect all later form fields, then submit the form yourself.
4. Target the earlier form deadline and independently verify it: 5 Dec 2026 11:59 PM EST converts to **Sunday 6 Dec 2026 5:59 AM WAT**, not Saturday. The supplied research reports the rules/FAQ as 12 Dec 23:59 UTC, or Sunday 13 Dec 00:59 WAT. The supplied research has a deadline conflict; this work did not independently verify the live form.

Codex built the code, ran tests and the browser demo, inspected screenshots, and prepared the drafts. The public repository was created and pushed; no post or submission was made.
