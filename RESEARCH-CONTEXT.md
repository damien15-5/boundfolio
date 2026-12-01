# Base Stocks Maxxing — research context (1 Dec 2026, WAT)

Sources fetched with Firecrawl on 1 Dec 2026. Official pages take precedence over news posts. All times below are Africa/Lagos (WAT, UTC+1) unless a source timestamp is quoted.

## Official campaign
- Landing: https://www.base.org/stocksmaxxing
- Official Rules: https://www.base.org/stocksmaxxing/rules
- Sponsor: Coinbase Technologies, Inc. ("Base")
- Period (rules): 5 Nov 2026 – 12 Dec 2026. Submissions must arrive in the Quest Period. Official timekeeping is the Sponsor's system; times in the rules are UTC unless the Quest Page says otherwise.
- Landing FAQ: "Share a Loom demo on X and tag @buildonbase, then complete the submission form by 11:59 PM UTC on December 12, 2026." That is **Sun 13 Dec 2026, 12:59 AM WAT**. "Didn’t register? You can still submit."
- Official ideas post: https://x.com/buildonbase/status/2120841565950062839 (12 Nov 2026, 12:30 PM WAT) — still says "submit an application … before December 5".
- Application/submission form currently linked from the Quest Page: https://docs.google.com/forms/d/1zotYvkeAtDjR2MKk3qNxyNIAfJ_IPQtzTtjNhOAF8js/viewform
  - Visible page-1 footer: "Ends December 5, 2026, 11:59pm EST" = **Sat 6 Dec 2026, 5:59 AM WAT**.
  - **Deadline conflict:** treat **5 Dec 11:59 PM EST** as the conservative target and keep materials ready through the official 12 Dec 23:59 UTC date. Do not invent a winner announcement date; official rules leave it to the Quest Page, which only says "Winners announced".

## Prizes
Landing FAQ (official):
- $50,000 in Base-track prizes
- $48,000 across partner prizes
- $6,000 community-voted build-in-public award
- Total marketed as $100,000+ paid in USDC on Base (rules: amounts stated in USD, paid in USDC unless the page says otherwise)

Track prize *pools* on the Quest Page (partner add-ons sit on top and have their own terms):
- Meme and Community Economies: $61,000 (9 partners)
- Agentic Stock Finance: $21,000 (3 partners: Base, Bankr, BaseStonk)
- Programmable Stock Markets: $23,000 (4 partners: Base, Bankr, BaseStonk, Clanker)

Per-place prize splits were **not** published on the official landing or rules pages as scraped.

## Eligibility and hard product rule
- 18+, not OFAC-sanctioned. Nigeria is eligible.
- Teams up to 5; prize paid to the Team Representative.
- **Projects that enable trading for US users are not eligible.** Must geofence the United States (IP + self-attestation + block deposit/mint/swap/rebalance for US). Research-only views may remain visible with a clear block on transactional actions. Do not claim the geofence is VPN-proof.
- Submissions must not claim voting rights or other issuer rights the token does not give.
- Do not imply endorsement by Coinbase, Base, or any public company.
- Entrants are responsible for securities/lending/derivatives/prediction-market compliance in the places they operate.
- No purchase or mainnet funding required. **Testnet submissions are not judged less favorably** (Official Rules §5). Deploy to **Base Sepolia / local Anvil only**. If a mainnet deploy is required, stop and report; do not spend real funds.
- One submission per track unless the Quest Page allows more; a project may win in only one track even if entered in more than one.
- Existing-token "Level Up" path is for tokens launched 5 Aug–4 Nov plus a new stock-linked feature. We are **Build New**. Launching a new meme token is optional and not required.

## How to enter (Official Rules §5)
1. Public X post with a video demo (e.g. Loom) explaining how it works, tagging **@buildonbase**.
2. Official submission form, including a link to that X post and the track(s).
3. Any extra track-section requirements.

The Google form scraped on 1 Dec shows an application-style first page (no X-post field visible). It has a "Next" button and requires Google sign-in, so later pages may exist and were not retrieved. Draft answers for every visible field, plus placeholders for X post / Loom / repo / demo URL.

Visible form fields (page 1):
- Email (record with response)
- Project name
- Full name
- Email address
- X Handle
- Describe your project in 1-2 sentences
- Current stage: Idea / Prototype / Live product
- Does your project have a token? Yes / No
- Entry type: Build New / Level Up
- Intended Base track: Meme and Community Economies / Agentic Stock Finance / Programmable Stock Markets / Other
- Launch partners (multi): o1 Exchange, Bankr, Stonks Exchange, Feel.cash, Base Stonk, Hydropump by Hydrex, Clanker, Sento, None
- What support is most valuable…
- Product or demo URL (N/A if not)
- Why should we select you…
- May we share details with selected partners? Yes / No
- You have read the Official Rules: Yes
- Accept conditions (includes US-trading exclusion): Yes

Do **not** submit the form or post on X from this machine.

## Judging
Official Rules §7: a sponsor-chosen panel scores eligible submissions against **criteria on the Quest Page**, equally weighted unless the page sets different weights. The 1 Dec scrape of the Quest Page did **not** list explicit criterion names or weights.

Secondary coverage (not official; originally CryptoBriefing 6 Nov 2026, also summarized on edgeX and a Binance Square post) reports:
- 50% real on-chain usage / traction
- 25% product quality
- 25% building in public
These weights were **not** confirmed on base.org. Still design for them: generate real testnet transactions, ship a polished product, and prepare (but do not publish) build-in-public X drafts tagging @buildonbase. The separate $6k award is community-voted.

## Official "ideas we'd love to see" (verbatim intent from @buildonbase)
### 1. Meme and Community Economies
- 1.1 Stock-quoted communities: community token trades against a supported stock token. Show both prices, two-sided pool exposure, fees, restrictions. Show us: launch → trading → any pool migration.
- 1.2 Community fees into a visible stock treasury: disclosed fee share, who can spend, holdings, concentration. Show us: fee received, approved purchase, reconciling report.
- 1.3 Stockholder clubs: perks from verifiable holdings without exposing the whole wallet; **not** company voting rights. Show us: join, prove holding, use benefit, lose eligibility after selling.
- 1.4 Giftable stock collectibles: message, optional unlock, eligibility check, ownership before claim, expiry refunds. Show us: create → send → claim, plus ineligible/expired refund.

### 2. Agentic Stock Finance
- 2.1 Agents that earn their stock treasury: sell a service, get paid in USDC via x402, user-set surplus into stocks, operating reserve first. Show us: real payment funding a permitted purchase.
- 2.2 Research-to-portfolio agents: preferences → researched allocation with citations, facts vs assumptions vs opinions, execute only after approval or within a mandate, refuse unmet constraints. Show us: brief → sourced proposal → approved portfolio, including a constraint the agent will not break.
- 2.3 Stock-backed working capital for agents: collateral, capped credit, revenue to repayment, reserve, risk flags. Show us: financed position, repay from revenue, react to a collateral drop.

### 3. Programmable Stock Markets
Official note: model portfolios already exist onchain (Bitwise models implemented by Glider). Wanted next: personalization, better controls, usable capital, new income, **clear terms and visible risks**.
- 3.1 Build-your-own stock indexes: theme, exclusions, max weight, cash reserve; flag unavailable assets; rebalance only within granted permissions. Show us: preference → basket → approval → rebalance, including one unavailable stock and one breached weight limit.
- 3.2 Options income desks: covered calls / cash-secured puts with real counterparty and enforceable settlement, not just a payoff chart.
- 3.3 Stock-backed loans: conservative limits, overnight gaps, paused transfers, stress scenario.
- 3.4 Earnings-event markets: observable metric, source, deadline, dispute process (legal/resolution risk is called out).

## Tokenized stocks on Base (builder docs)
- API (no key): `https://api.coinbase.com/v1/tokenized-stocks`
  Endpoints include list, `/chains`, `/nav-feeds`, `/total-supply/{addr}`, `/metadata/{ticker}`, icons, prospectuses, corporate actions.
- Tokens are Coinbase-issued B20 (ERC-20 extension, Base-native precompiles). Identify by **address**, not ticker. Metadata can change.
- **One token is not permanently one share.** Always apply the current WAD multiplier (`uiMultiplier` / `balanceOfUI` / `toUIAmount`). Dividends currently increase the multiplier rather than paying cash.
- `nav_price` is the last published Chainlink-based NAV/reference, **not** a live bid/ask. Check `nav_price_updated_at` and apply staleness bounds. Feeds run 24/5, hold last close on weekends/holidays, freeze during corporate actions. Token price = underlying market price × multiplier. Coinbase feeds report **Total Return Values**.
- Policies: allow/block lists via `isAuthorized(policyID, account)`. `approve()` is not policy-gated. Pauses can disable specific functions.
- Docs compliance note: secondary-market holding/transfer is described as permissionless; KYC is for Authorized Participant mint/redeem. Onchain policies can still block sanctioned addresses. **This does not override the contest rule:** our product must not enable trading for US users.
- "Coinbase tokenized stocks are available only to persons in eligible jurisdictions outside of the United States." Integrators must apply restrictions.
- Onchain Registry for feeds: `0x3f3E8cf41cdd3b1D118c16471aB0113DfDDd5CaD` (mainnet). Do not treat feed addresses as token addresses.
- Sample API row on 1 Dec 2026: `RKTc` (Rocket Companies, Inc.), decimals 8, multiplier 1, contract `0xb200000000000000000000000D3176ee4af1102d` (B20-style precompile address). Tokens are certificates over shares via Coinbase Onchain SPV Ltd (ADGM), not direct equity or voting rights.
- Other ecosystems (xStocks/Backed, Ondo, Robinhood tokenized equity) exist; **this contest is about products on Base**, preferably integrating Coinbase tokenized stocks / B20 + the official API. On testnet, mock B20-like assets (multiplier, policy, pause, stale NAV) because mainnet precompiles will not be used.

## Partners / extra resources
- Ideas: the @buildonbase post above
- Builder Codes: https://docs.base.org/build-on-base/assign-user-attributes
- Tokenized Stocks API: https://docs.base.org/sdks/tokenized-stocks/overview
- Integrate: https://docs.base.org/build-on-base/integrate-defi/list-tokenized-stocks
- Builder Stack: https://docs.base.org/get-started/builder-stack
- Stocks explainer: https://www.base.org/stocks

Do not join partner Telegrams or pay for anything. Partner programs have separate terms.

## Implications for a first-place build
- Execute an official "Show us" flow completely and visibly.
- Correct B20 multiplier + stale-NAV handling is a technical differentiator.
- US geofence and eligibility refunds/blocks must be first-class, demoed, and honest.
- Beautiful UI, visible risks, no fake endorsements, no "you own Apple voting rights".
- Real testnet (or Anvil-fork) transactions for the 50% usage rumour and for a credible demo.
- Prepare build-in-public drafts; publishing them requires Damien's explicit yes from @EDamien69908.
