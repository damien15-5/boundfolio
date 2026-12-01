# Codex brief: Base Stocks Maxxing entry (Boundfolio)

Date: Tue 1 Dec 2026. Timezone Africa/Lagos (WAT). Conservative form date: Sat 6 Dec 2026, 5:59 AM WAT (5 Dec 11:59 PM EST on the Google form). Official rules/FAQ date: Sun 13 Dec 2026, 12:59 AM WAT (12 Dec 23:59 UTC). Aim to finish a complete, tested, documented, demo-ready product now.

You are building Damien's (XAVORIAN) entry for Coinbase/Base Stocks Maxxing Season. Aim for first place in Programmable Stock Markets. Work carefully. Do not one-shot the code: build, run real tests, fix, take screenshots, fix UI/UX and contract bugs, and repeat until the UI is beautiful, the contracts are solid, and the official "Show us" flow makes sense end-to-end.

## Hard rules
- Work ONLY under /workspace/hackathons-dec/base-stocks/. Never read, list, or touch /mnt/bot, Bounty Bot folders or browsers, other agents' Codex sessions, /workspace/makefun, /workspace/makefun-work, or /workspace/dorahacks/secrets.
- Do not post on X, send email/DMs, pay anything, or create paid accounts. Free only. No real-fund transfers.
- Deploy contracts to **local Anvil and/or Base Sepolia only**. If you believe mainnet is required, STOP and write the reason in STATUS.md. Do not spend real ETH/USDC.
- Never print, commit, or write into README/FORM-DRAFT/X-draft any mnemonic, private key, password, or token. If a command would print a seed phrase or private key, redirect it to /workspace/hackathons-dec/base-stocks/.secrets/ (mode 600) and do not echo it.
- Do not change global git config. If you init a git repo, set ONLY local config: user.name "Damien (XAVORIAN)" and user.email "xavorian01@gmail.com".
- Do not imply endorsement by Coinbase, Base, or any public company. Do not claim voting rights or direct legal title in underlying shares.
- Do not fabricate a live deployment, usage metrics, or screenshots. If a faucet/RPC is blocked, say so and leave local proof plus deploy scripts.
- PATH must include $HOME/.foundry/bin and $HOME/.local/bin. Foundry (forge 1.9.0) is already installed at /home/box/.foundry/bin. Google Chrome is at /usr/bin/google-chrome. ffmpeg is installed. gh is authenticated as damien15-5.
- You write ALL application and contract code. Iterate until tests pass and the demo is visually excellent.

## What already exists (read first)
- /workspace/hackathons-dec/RESEARCH.md (contest shortlist)
- /workspace/hackathons-dec/base-stocks/RESEARCH-CONTEXT.md (official rules, form fields, B20/API notes, deadline conflict)
- /workspace/hackathons-dec/base-stocks/IDEA-COMPARISON.md (winner already chosen)

Public docs:
- https://www.base.org/stocksmaxxing
- https://www.base.org/stocksmaxxing/rules
- https://docs.base.org/sdks/tokenized-stocks/overview
- https://docs.base.org/build-on-base/integrate-defi/list-tokenized-stocks
- Official ideas: https://x.com/buildonbase/status/2120841565950062839
- Token list API (no key): https://api.coinbase.com/v1/tokenized-stocks

## Product to build: Boundfolio
A permission-bounded, personalized on-chain index of Coinbase tokenized stocks (B20). Users set a mandate (theme or sector inclusion, sector exclusions, max weight per name, optional cash reserve). A research assistant proposes a sourced basket, separates facts / assumptions / opinions, and **refuses constraints the available assets cannot meet**. After explicit approval, a vault holds the basket and may rebalance only inside the granted mandate. US users are geofenced from every transactional action.

Official "Show us" that MUST work in the demo and in tests:
1. User sets preferences.
2. System builds a basket (assistant + deterministic allocator).
3. User approves the mandate on-chain.
4. Vault rebalances within permissions.
5. One **unavailable** stock is flagged and not silently substituted in a way that hides the gap.
6. One **breached max-weight** (or attempted breach) is rejected by the contract, not only the UI.

Also required:
- US geofence: detect US (IP hint + required self-attestation of non-US, 18+). Transactional buttons disabled; contract-side guard where possible (e.g. a compliance/allow hook or signed attestation the vault checks). Honest copy: this is not VPN-proof; US persons must not use trading features.
- B20-aware accounting: never assume 1 token = 1 share. Use current multiplier (WAD) for share-equivalent units and NAV. Surface multiplier and last NAV timestamp. Reject or warn on stale NAV (weekend/holiday/heartbeat). Distinguish NAV/reference from an execution price.
- Visible risks and terms: tokenized certificates, not direct shares; no issuer voting rights; not investment advice; unaudited prototype.
- Beautiful, production-feeling UI (dark, precise typography, Base-blue accents, real-looking dashboard, mandate editor, allocation chart, activity feed, blocked-US state, stale-NAV banner). No generic "crypto template" clutter. Mobile-tolerant but desktop-first is fine.
- Builder Codes / attribution only if they can be added simply and correctly; skip if they require paid accounts or unclear setup.

## Technical shape (you may refine, but keep the product complete)
Suggested layout under /workspace/hackathons-dec/base-stocks/app/ :
- `contracts/` Foundry project: mock B20-like tokens (multiplier, policy/isAuthorized, pause), mock NAV oracle with staleness, MandateRegistry or equivalent, IndexVault (deposit USDC-mock or stock tokens, mint index shares, rebalance within max weights / exclusions / cash reserve, reject illegal rebalance), tests with high coverage of happy path + the two official failure cases + US/compliance reject + stale NAV + multiplier change mid-holding.
- `web/` a polished Next.js or Vite+React app (you choose; prefer whatever you can run and screenshot reliably). Connect via wagmi/viem to Anvil (and optionally Base Sepolia). Include a demo mode with a labelled synthetic walkthrough that still talks to a real local chain.
- `scripts/` deploy local and Base Sepolia, seed demo data, screenshot helper.
- README.md (what it is, why it is different from Bitwise/Glider model portfolios, how to run, how to test, architecture, disclaimers, addresses once deployed).

For Base Sepolia: you may create a throwaway key in .secrets/ if needed. Use a public faucet only (no cards, no paid RPC if a free one works: public Sepolia RPC or foundry). If the faucet needs a captcha in a browser, do not bypass it; document the exact steps and keep a local Anvil demo fully working.

## Iteration loop (mandatory)
1. Scaffold contracts + web and write tests first for the "Show us" paths.
2. `forge test` must pass. Fix until it does.
3. Run Anvil, deploy, seed, run the web app.
4. Drive the official flow with a script and/or headless Chrome (`google-chrome --headless`). Save screenshots under /workspace/hackathons-dec/base-stocks/demo/ (home, mandate editor, proposal with citations and a refused constraint, approval tx, vault holdings with share-equivalent NAV and multiplier, successful rebalance, rejected overweight, unavailable asset, US-blocked state, stale-NAV warning).
5. Look at the screenshots (read the PNG files). Fix spacing, contrast, copy, empty states, and any broken layout. Repeat until it looks excellent.
6. If time allows, record a 60–90s silent or captioned MP4 with ffmpeg from those screens or a screen capture of the local app. Do not upload to Loom/YouTube.

## Submission materials (do not submit)
- /workspace/hackathons-dec/base-stocks/DEMO-SCRIPT.md — shot list, voiceover/script, ~60–90s, covering the official Show-us including the two failure cases and the US block.
- /workspace/hackathons-dec/base-stocks/FORM-DRAFT.md — answers for every visible Google form field. Use:
  - Full name: Ezeani Chukwuebuka Damien
  - Email: xavorian01@gmail.com
  - X handle: @EDamien69908
  - Entry type: Build New
  - Track: Programmable Stock Markets
  - Token: No (index vault shares are basket receipts, not a meme token — describe honestly)
  - Stage: Prototype or Live product, whichever is true after deploy
  - Partners: None (unless a free, already-documented integration is actually in the build)
  - Share with partners: Yes
  - Official rules: Yes; accept conditions: Yes
  - Placeholders for demo URL, repo URL, and X post URL
  - A "page 2 unknown fields" note: X post / Loom may appear after Next; include draft text for those too
- /workspace/hackathons-dec/base-stocks/X-DRAFT.md — one submission post (video + short explanation + tag @buildonbase, no implied endorsement) and 2–3 optional build-in-public posts. Clearly labelled DRAFT. Do not post.
- /workspace/hackathons-dec/base-stocks/STATUS.md — idea, what was built, test results, demo evidence, deploy status, Codex work done, remaining blockers, exact next steps for Damien (X post yes, form submit, faucet if any).

## GitHub
When tests pass, README is honest, and .secrets is not included: you MAY create a public repo `damien15-5/boundfolio` with `gh` and push. LICENSE MIT or Apache-2.0. If gh fails, leave the local repo and stop. Do not force-push. Do not add secrets.

## Start now
Prefer a complete, beautiful Boundfolio over extra tracks or half-finished options/lending. If you improve the name slightly, keep it short, unencumbered, and update STATUS + README consistently — do not imply it is an official Base/Coinbase product.
