# Idea comparison — Base Stocks Maxxing

Date: Tue 1 Dec 2026 (WAT). Scored for Official "Show us" fit, US-trading safety, technical depth (B20/NAV/permissions), demo completeness in ~1 week, likely crowding, and on-chain usage potential (secondary reports say 50% of score). Scale 1–5. Official sources beat news posts.

## Track 1 — Meme and Community Economies ($61k pool, likely most crowded)

| Idea | Show-us fit | US-safe | Depth | Demo | Crowding (lower=worse) | Usage potential | Total | Notes |
|---|---|---|---|---|---|---|---|---|
| 1.1 Stock-quoted community token | 5 | 2 | 4 | 3 | 2 | 5 | 21 | Trading is the product; easy to accidentally serve US users; meme-token crowding. |
| 1.2 Fee share → stock treasury | 5 | 4 | 3 | 4 | 3 | 3 | 22 | Clean compliance story, weaker "new primitive". |
| 1.3 Stockholder clubs | 5 | 5 | 3 | 4 | 3 | 2 | 22 | Strong eligibility UX; fewer repeat txs; must not imply issuer voting rights. |
| 1.4 Giftable stock collectibles | 5 | 5 | 4 | 5 | 3 | 3 | 25 | Official refund/ineligible paths are excellent and judge-friendly. |

Best in track: **1.4 Giftable stock collectibles**.

## Track 2 — Agentic Stock Finance ($21k pool)

| Idea | Show-us fit | US-safe | Depth | Demo | Crowding | Usage potential | Total | Notes |
|---|---|---|---|---|---|---|---|---|
| 2.1 Agent earns treasury via x402 | 5 | 3 | 4 | 2 | 3 | 3 | 20 | Needs a real USDC payment; hard under a no-spend rule. |
| 2.2 Research-to-portfolio agent | 5 | 4 | 4 | 4 | 3 | 3 | 23 | Perfect mandate-refusal demo; execution must stay geofenced and approval-gated. |
| 2.3 Agent working-capital credit | 5 | 3 | 5 | 2 | 3 | 3 | 21 | Lending + liquidation is easy to get wrong and more legally sensitive. |

Best in track: **2.2 Research-to-portfolio agent**.

## Track 3 — Programmable Stock Markets ($23k pool)

| Idea | Show-us fit | US-safe | Depth | Demo | Crowding | Usage potential | Total | Notes |
|---|---|---|---|---|---|---|---|---|
| 3.1 Build-your-own stock indexes | 5 | 4 | 5 | 5 | 3 | 5 | 27 | Officially requested next step beyond Bitwise/Glider model portfolios: personalization + hard controls. Many txs (create, approve, deposit, rebalance, reject). |
| 3.2 Options income desk | 5 | 3 | 5 | 2 | 3 | 3 | 21 | Needs a real counterparty and enforceable settlement. |
| 3.3 Stock-backed loans | 5 | 3 | 5 | 2 | 3 | 4 | 22 | Overnight gaps and pauses are required; liquidation risk is high. |
| 3.4 Earnings-event markets | 5 | 2 | 4 | 3 | 3 | 4 | 21 | Rules themselves flag legal/resolution risk. |

Best in track: **3.1 Build-your-own stock indexes**.

## Winner

**Boundfolio** — a permission-bounded, personalized on-chain stock index for Coinbase tokenized stocks (B20), entered in **Programmable Stock Markets**.

Why this beats 1.4 and 2.2 as the single submission:
- It is a net-new market primitive, which is exactly this track's brief.
- The official "Show us" path is fully implementable: preference → basket → approval → rebalance, plus an unavailable stock and a breached max-weight that the vault refuses.
- B20 multipliers, share-equivalent NAV, and stale Chainlink NAV handling are visible, correct, and uncommon.
- A research assistant (lite 2.2) can propose a sourced allocation and **refuse to break the user's mandate**, then the user approves on-chain. That strengthens quality without depending on x402 payments.
- Many legitimate testnet transactions support the reported usage criterion.
- US users can browse and simulate but cannot deposit, swap, or rebalance. The product never claims issuer voting rights.

Not chosen: 1.4 (excellent, but more of a transfer wrapper than a market primitive; one-shot gifts generate less repeated usage) and standalone 2.2 (weaker without a real on-chain primitive and a live LLM budget).

Primary track: **Programmable Stock Markets**. Do not also enter a second track unless the later form page clearly allows it and the same project can win only one.

Product promises we will keep:
- Clear terms and visible risks on every transactional screen.
- Weights, cash reserve, exclusions, and permissions enforced on-chain, not only in the UI.
- Honest labels: tokenized certificates, not direct shares; NAV is a reference, not an execution price.
- Testnet or clearly labelled mocks; no fabricated mainnet activity.
