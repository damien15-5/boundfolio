import { revertMessage } from "./revertMessage.js";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  createPublicClient,
  createWalletClient,
  http,
  parseEther,
  formatEther,
} from "viem";
import { foundry } from "viem/chains";
import "./style.css";
const symbols = ["NTHc", "MRDc", "ATLc"];
const names = ["Northstar Cloud", "Meridian Devices", "Atlas Software"];
const colors = ["#3878ff", "#93b5ff", "#b7a5fd"];
const short = (a) => a?.slice(0, 6) + "…" + a?.slice(-4);
const money = (n) =>
  "$" +
  Number(n).toLocaleString("en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
function App() {
  const [d, D] = useState(null),
    [abi, A] = useState(null),
    [tab, T] = useState("overview"),
    [cap, C] = useState(45),
    [reserve, R] = useState(10),
    [included, I] = useState([true, true, true]),
    [proposal, P] = useState(false),
    [attest, S] = useState(false),
    [region, G] = useState("checking"),
    [demo, Q] = useState(false),
    [active, V] = useState(false),
    [funded, F] = useState(false),
    [balances, B] = useState([0, 0, 0, 0]),
    [mult, M] = useState([1, 1, 1]),
    [prices, PR] = useState([100, 100, 100]),
    [approvedCap, AC] = useState(0),
    [approvedReserve, AR] = useState(0),
    [approvedAssets, AA] = useState([false, false, false]),
    [updated, U] = useState(0),
    [activity, H] = useState([]),
    [message, E] = useState(""),
    [busy, Y] = useState(false),
    [stale, ST] = useState(false);
  const pub = createPublicClient({
    chain: foundry,
    transport: http("http://127.0.0.1:8545"),
  });
  useEffect(() => {
    Promise.all(
      [
        "/deployment.json",
        "/Boundfolio.json",
        "/MockAsset.json",
        "/MockOracle.json",
      ].map((x) => fetch(x).then((r) => r.json())),
    )
      .then(([dep, v, a, o]) => {
        D(dep);
        A({ v, a, o });
      })
      .catch(() =>
        E("Local deployment not found. Start Anvil and run the deploy script."),
      );
    fetch("https://ipapi.co/json/")
      .then((r) => r.json())
      .then((x) =>
        G(
          x.country_code === "US"
            ? "us"
            : x.country_code
              ? "non-us"
              : "unknown",
        ),
      )
      .catch(() => G("unknown"));
  }, []);
  async function refresh() {
    if (!d || !abi) return;
    try {
      let read = (address, ab, functionName, args = []) =>
        pub.readContract({ address, abi: ab, functionName, args });
      let [on, sh, mc, mr, ...rest] = await Promise.all([
        read(d.vault, abi.v, "mandateActive"),
        read(d.vault, abi.v, "shares"),
        read(d.vault, abi.v, "maxWeightBps"),
        read(d.vault, abi.v, "reserveBps"),
        ...[d.cash, ...d.assets].map((x) =>
          read(x, abi.a, "balanceOf", [d.vault]),
        ),
        ...d.assets.map((x) => read(x, abi.a, "multiplier")),
        ...d.assets.map((x) => read(d.oracle, abi.o, "quotes", [x])),
        ...d.assets.map((x) => read(d.vault, abi.v, "allowed", [x])),
      ]);
      V(on);
      F(sh > 0n);
      AC(Number(mc) / 100);
      AR(Number(mr) / 100);
      B(rest.slice(0, 4).map((x) => Number(formatEther(x))));
      M(rest.slice(4, 7).map((x) => Number(formatEther(x))));
      AA(rest.slice(10, 13));
      PR(rest.slice(7, 10).map((x) => Number(formatEther(x[0]))));
      U(Math.min(...rest.slice(7, 10).map((x) => Number(x[1]))));
      let block = await pub.getBlock();
      ST(
        rest
          .slice(7, 10)
          .some((x) => Number(block.timestamp) - Number(x[1]) > 36 * 3600),
      );
    } catch (e) {
      E("Could not read local chain. Is Anvil running?");
    }
  }
  useEffect(() => {
    refresh();
  }, [d, abi]);
  const values = balances.slice(1).map((x, i) => x * mult[i] * prices[i]),
    total = balances[0] + values.reduce((a, b) => a + b, 0),
    weights = values.map((v) => (total ? (v / total) * 100 : 0));
  const count = included.filter(Boolean).length,
    feasible = count > 0 && count * Number(cap) >= 100 - Number(reserve);
  const blocked = region === "us" || !attest || (!demo && region !== "non-us");
  async function tx(label, fn, args) {
    if (blocked) {
      E(
        "Transactions are locked until the location check and non-US, 18+ attestation pass.",
      );
      return;
    }
    Y(true);
    E("");
    let simulationError;
    try {
      const wallet = createWalletClient({
        account: d.user,
        chain: foundry,
        transport: http("http://127.0.0.1:8545"),
      });
      try {
        await pub.simulateContract({
          account: d.user,
          address: d.vault,
          abi: abi.v,
          functionName: fn,
          args,
        });
      } catch (error) {
        simulationError = error;
      }
      let hash = await wallet.writeContract({
        address: d.vault,
        abi: abi.v,
        functionName: fn,
        args,
        gas: 3000000n,
      });
      let receipt = await pub.waitForTransactionReceipt({ hash });
      if (receipt.status !== "success")
        throw simulationError || Error("Contract transaction reverted.");
      H((x) => [{ label, hash, time: new Date().toLocaleTimeString() }, ...x]);
      E(label + " confirmed on local Anvil.");
      await refresh();
    } catch (e) {
      E(revertMessage(simulationError || e));
    } finally {
      Y(false);
    }
  }
  async function bumpMultiplier() {
    if (blocked || !funded) return;
    Y(true);
    E("");
    try {
      const wallet = createWalletClient({
        account: d.admin,
        chain: foundry,
        transport: http("http://127.0.0.1:8545"),
      });
      const hash = await wallet.writeContract({
        address: d.assets[0],
        abi: abi.a,
        functionName: "setMultiplier",
        args: [parseEther("1.1")],
      });
      await pub.waitForTransactionReceipt({ hash });
      H((x) => [
        {
          label: "Mock multiplier updated to 1.10×",
          hash,
          time: new Date().toLocaleTimeString(),
        },
        ...x,
      ]);
      await refresh();
      E(
        "Mock multiplier updated on local Anvil. Share-equivalent units and reference value changed.",
      );
    } catch (e) {
      E(revertMessage(e));
    } finally {
      Y(false);
    }
  }
  function build() {
    P(true);
    E("");
    T("proposal");
  }
  function demoDeposit() {
    let n = approvedAssets.filter(Boolean).length;
    if (!n) return;
    let cashAmount = (10000 * approvedReserve) / 100;
    let per = (10000 - cashAmount) / n;
    let amounts = approvedAssets.map((yes, i) =>
      yes ? parseEther((per / (prices[i] * mult[i])).toFixed(12)) : 0n,
    );
    tx("Initial basket deposited", "deposit", [
      parseEther(cashAmount.toFixed(12)),
      amounts,
    ]);
  }
  return (
    <div className="shell">
      <aside>
        <div className="brand">
          <span className="mark">◈</span>
          <span>
            boundfolio<small>PERSONAL INDEXES</small>
          </span>
        </div>
        <div className="side-label">WORKSPACE</div>
        {[
          ["overview", "◫", "Overview"],
          ["mandate", "◇", "Mandate builder"],
          ["proposal", "✳", "Research proposal"],
          ["vault", "▤", "My vault"],
        ].map(([id, icon, label]) => (
          <button
            className={"nav " + (tab === id ? "selected" : "")}
            onClick={() => T(id)}
            key={id}
          >
            <span>{icon}</span>
            {label}
            {id === "vault" && <i>01</i>}
          </button>
        ))}
        <div className="side-bottom">
          <div className="network">
            <span className="dot" /> Anvil local <b>DEMO</b>
          </div>
          <p>
            Built for the curious.
            <br />
            Bounded by your rules.
          </p>
          <div className="account">
            <span className="avatar">D</span>
            <span>
              Demo account<small>{d ? short(d.user) : "Connecting…"}</small>
            </span>
            <span className="chev">⌄</span>
          </div>
        </div>
      </aside>
      <main>
        <header>
          <div>
            <span className="crumb">Workspace</span>
            <span className="slash">/</span>
            <span>
              {
                {
                  overview: "Overview",
                  mandate: "Mandate builder",
                  proposal: "Research proposal",
                  vault: "My vault",
                }[tab]
              }
            </span>
          </div>
          <div className="header-right">
            <span className="pill">
              <span className="dot" /> Local chain
            </span>
            <button className="outline" onClick={() => T("mandate")}>
              Edit mandate <span>↗</span>
            </button>
          </div>
        </header>
        <div className="content">
          <div className="demo-banner">
            <span>✦</span>
            <div>
              <b>Synthetic demo environment</b>{" "}
              <span>
                · Mock assets, mock prices and a local unlocked account. No real
                stocks or funds.
              </span>
            </div>
            <button onClick={() => Q(!demo)}>
              {demo ? "Demo location enabled" : "Enable demo location"} →
            </button>
          </div>
          {message && (
            <div
              className={
                "toast " +
                (message.toLowerCase().includes("revert") ||
                message.toLowerCase().includes("reject")
                  ? "error"
                  : "")
              }
            >
              <span>{message}</span>
              <button onClick={() => E("")}>×</button>
            </div>
          )}
          {region === "us" && (
            <div className="warning">
              <span>⊘</span>
              <div>
                <b>US location detected — transactions blocked</b>
                <p>
                  Research remains available. US persons must not use trading
                  features. This simulated check is not VPN-proof.
                </p>
              </div>
            </div>
          )}
          {(stale || tab === "vault") && (
            <div className={"warning " + (!stale ? "subtle" : "")}>
              <span>◷</span>
              <div>
                <b>
                  {stale
                    ? "NAV is stale — rebalances blocked"
                    : "Reference prices are not execution prices"}
                </b>
                <p>
                  {stale
                    ? "The 36-hour heartbeat has elapsed. Refresh the oracle before transacting."
                    : "NAV can pause on weekends, holidays or corporate actions. Last update: " +
                      (updated
                        ? new Date(updated * 1000).toLocaleString()
                        : "unavailable") +
                      "."}
                </p>
              </div>
            </div>
          )}
          {tab === "overview" && (
            <>
              <div className="heading">
                <div>
                  <div className="eyebrow">
                    YOUR PERSONAL INDEX <span> / 01</span>
                  </div>
                  <h1>
                    Invest with a<br />
                    <em>point of view.</em>
                  </h1>
                  <p>
                    Build a stock index around what matters to you.
                    <br />
                    Set the boundaries. Keep control.
                  </p>
                  <div className="hero-actions">
                    <button className="primary" onClick={() => T("mandate")}>
                      Build your mandate <span>↗</span>
                    </button>
                    <button className="text-button" onClick={() => T("vault")}>
                      Explore the vault <span>→</span>
                    </button>
                  </div>
                </div>
                <div className="hero-art">
                  <div className="orb orb1" />
                  <div className="orb orb2" />
                  <div className="orbit o1" />
                  <div className="orbit o2" />
                  <div className="art-card">
                    <span>YOUR INDEX</span>
                    <strong>
                      Made to
                      <br />
                      your measure<span>.</span>
                    </strong>
                    <div className="art-line" />
                    <small>PERSONAL BY DESIGN &nbsp; ↗</small>
                  </div>
                  <span className="art-caption">
                    A CLEARER WAY TO HOLD A VIEW &nbsp; / &nbsp; 001
                  </span>
                </div>
              </div>
              <div className="section-head">
                <div>
                  <div className="eyebrow">THE WORKSPACE</div>
                  <h2>Your rules, made visible.</h2>
                </div>
                <p>
                  From an idea to a bounded basket.
                  <br />
                  Every step stays in your hands.
                </p>
              </div>
              <div className="feature-grid">
                <div className="feature">
                  <span className="feature-icon">⌘</span>
                  <small>01 / DEFINE</small>
                  <h3>Write the rules</h3>
                  <p>
                    Choose a theme, exclusions, a maximum weight and a cash
                    buffer.
                  </p>
                  <button onClick={() => T("mandate")}>
                    Set preferences ↗
                  </button>
                </div>
                <div className="feature">
                  <span className="feature-icon">✳</span>
                  <small>02 / REVIEW</small>
                  <h3>See the reasoning</h3>
                  <p>
                    Review a sourced proposal, including gaps and constraints it
                    can’t meet.
                  </p>
                  <button onClick={() => T("proposal")}>View research ↗</button>
                </div>
                <div className="feature">
                  <span className="feature-icon">⌁</span>
                  <small>03 / CONTROL</small>
                  <h3>Keep your bounds</h3>
                  <p>
                    Approve a mandate on-chain. The vault rejects trades outside
                    it.
                  </p>
                  <button onClick={() => T("vault")}>Open vault ↗</button>
                </div>
              </div>
            </>
          )}
          {tab === "mandate" && (
            <>
              <div className="page-title">
                <div>
                  <div className="eyebrow">01 / DEFINE YOUR INDEX</div>
                  <h1>
                    Make it yours<span className="blue">.</span>
                  </h1>
                  <p>
                    Start with a point of view. We’ll work within your limits.
                  </p>
                </div>
                <span className="step">
                  STEP 01 <span>/ 03</span>
                </span>
              </div>
              <div className="builder-layout">
                <div className="panel">
                  <div className="panel-head">
                    <div>
                      <h3>Investment mandate</h3>
                      <p>These preferences shape the proposed basket.</p>
                    </div>
                    <span className="tag">CUSTOM</span>
                  </div>
                  <label className="field-label">
                    INDEX THEME <span>01</span>
                  </label>
                  <div className="choice active-choice">
                    <span className="choice-icon">✳</span>
                    <div>
                      <b>Cloud & computing</b>
                      <small>
                        A synthetic, technology-focused demonstration
                      </small>
                    </div>
                    <span className="check">✓</span>
                  </div>
                  <label className="field-label">
                    INCLUDED NAMES <span>02</span>
                  </label>
                  <p className="hint">
                    Exclude any synthetic name from the eligible universe.
                  </p>
                  <div className="chips">
                    {names.map((n, i) => (
                      <button
                        className={"chip " + (included[i] ? "on" : "")}
                        key={n}
                        onClick={() =>
                          I(included.map((v, j) => (i === j ? !v : v)))
                        }
                      >
                        {included[i] ? "✓" : "+"} &nbsp;{n}
                      </button>
                    ))}
                  </div>
                  <div className="sliders">
                    <div>
                      <label className="field-label">
                        MAX WEIGHT PER NAME <b>{cap}%</b>
                      </label>
                      <input
                        type="range"
                        min="10"
                        max="60"
                        value={cap}
                        onChange={(e) => C(+e.target.value)}
                      />
                      <div className="range-label">
                        <span>10%</span>
                        <span>60%</span>
                      </div>
                      <p className="hint">
                        No single holding can exceed this share of the vault.
                      </p>
                    </div>
                    <div>
                      <label className="field-label">
                        MINIMUM CASH RESERVE <b>{reserve}%</b>
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="40"
                        value={reserve}
                        onChange={(e) => R(+e.target.value)}
                      />
                      <div className="range-label">
                        <span>0%</span>
                        <span>40%</span>
                      </div>
                      <p className="hint">
                        A minimum portion stays in synthetic cash.
                      </p>
                    </div>
                  </div>
                  <button className="primary wide" onClick={build}>
                    Build my proposal <span>→</span>
                  </button>
                </div>
                <div>
                  <div className="panel side-panel">
                    <div className="eyebrow">YOUR GUARDRAILS</div>
                    <h3>Mandate at a glance</h3>
                    <div className="rule">
                      <span>Theme</span>
                      <b>Cloud & computing</b>
                    </div>
                    <div className="rule">
                      <span>Eligible names</span>
                      <b>{count} of 3</b>
                    </div>
                    <div className="rule">
                      <span>Max per name</span>
                      <b>{cap}%</b>
                    </div>
                    <div className="rule">
                      <span>Cash reserve</span>
                      <b>{reserve}% minimum</b>
                    </div>
                    <div className="info-box">
                      ◈ &nbsp; The vault enforces these limits on-chain after
                      you approve them.
                    </div>
                  </div>
                  <div className="footnote">
                    This is a research prototype, not investment advice.
                    Synthetic names are used to demonstrate the workflow.
                  </div>
                </div>
              </div>
            </>
          )}
          {tab === "proposal" && (
            <>
              <div className="page-title">
                <div>
                  <div className="eyebrow">02 / RESEARCH & REVIEW</div>
                  <h1>
                    A considered proposal<span className="blue">.</span>
                  </h1>
                  <p>Your preferences, translated into a transparent basket.</p>
                </div>
                <span className="step">
                  STEP 02 <span>/ 03</span>
                </span>
              </div>
              {!proposal ? (
                <div className="panel empty">
                  <h3>Start with your preferences</h3>
                  <p>Build a mandate to generate a deterministic proposal.</p>
                  <button className="primary" onClick={() => T("mandate")}>
                    Set preferences →
                  </button>
                </div>
              ) : (
                <div className="builder-layout">
                  <div>
                    <div className="panel">
                      <div className="panel-head">
                        <div>
                          <h3>Proposed allocation</h3>
                          <p>
                            Equal-weight eligible names after the cash reserve.
                          </p>
                        </div>
                        <span className="tag">DETERMINISTIC</span>
                      </div>
                      {!feasible ? (
                        <div className="refusal">
                          <b>⊘ &nbsp; Constraint refused</b>
                          <p>
                            {count} eligible names at a {cap}% cap cannot fill{" "}
                            {100 - reserve}% of the basket. Increase the cap,
                            include more names, or increase cash.
                          </p>
                          <button onClick={() => T("mandate")}>
                            Adjust preferences →
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="allocation-bar">
                            {included.map(
                              (yes, i) =>
                                yes && (
                                  <span
                                    key={i}
                                    style={{
                                      width: (100 - reserve) / count + "%",
                                      background: colors[i],
                                    }}
                                  />
                                ),
                            )}
                            <span
                              style={{
                                width: reserve + "%",
                                background: "#303b50",
                              }}
                            />
                          </div>
                          {included.map(
                            (yes, i) =>
                              yes && (
                                <div className="allocation-row" key={i}>
                                  <span
                                    className="asset-icon"
                                    style={{ background: colors[i] }}
                                  >
                                    {symbols[i][0]}
                                  </span>
                                  <span>
                                    <b>{names[i]}</b>
                                    <small>
                                      {symbols[i]} · Synthetic certificate
                                    </small>
                                  </span>
                                  <strong>
                                    {((100 - reserve) / count).toFixed(1)}%
                                  </strong>
                                </div>
                              ),
                          )}
                          <div className="allocation-row">
                            <span className="asset-icon cash">$</span>
                            <span>
                              <b>Demo cash</b>
                              <small>dUSD · synthetic</small>
                            </span>
                            <strong>{reserve.toFixed(1)}%</strong>
                          </div>
                        </>
                      )}
                      <div className="unavailable">
                        <b>
                          ⚑ &nbsp; Unavailable: Helios Semiconductors
                          (synthetic)
                        </b>
                        <p>
                          No eligible semiconductor name exists in this
                          synthetic universe. The gap remains visible; nothing
                          was silently substituted.
                        </p>
                      </div>
                    </div>
                    <div className="panel research">
                      <h3>
                        Research notes{" "}
                        <span className="tag">SOURCES & CONTEXT</span>
                      </h3>
                      <p>
                        <b>FACT</b> B20 balances use a multiplier; token units
                        are not permanently one share.{" "}
                        <a
                          href="https://docs.base.org/sdks/tokenized-stocks/overview"
                          target="_blank"
                        >
                          B20 overview ↗
                        </a>
                      </p>
                      <p>
                        <b>ASSUMPTION</b> The three names and $100 reference
                        values are synthetic and do not represent listed
                        companies.
                      </p>
                      <p>
                        <b>OPINION</b> Equal weighting is an illustrative
                        diversification choice, not a recommendation.
                      </p>
                      <p>
                        <b>FACT</b> Published NAV is a reference, not a
                        guaranteed execution price.{" "}
                        <a
                          href="https://docs.base.org/build-on-base/integrate-defi/list-tokenized-stocks"
                          target="_blank"
                        >
                          Integration guide ↗
                        </a>
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="panel side-panel">
                      <div className="eyebrow">PERMISSION CHECK</div>
                      <h3>Before you approve</h3>
                      {active && (
                        <div className="info-box">
                          ✓ Mandate approved on-chain · {approvedCap}% max
                          weight · {approvedReserve}% minimum cash
                        </div>
                      )}
                      <p className="hint">
                        Your approval grants this local vault permission to
                        rebalance only within the stated bounds.
                      </p>
                      <div className="rule">
                        <span>Max per name</span>
                        <b>{cap}%</b>
                      </div>
                      <div className="rule">
                        <span>Cash reserve</span>
                        <b>{reserve}%</b>
                      </div>
                      <div className="rule">
                        <span>Location hint</span>
                        <b>
                          {region === "us"
                            ? "US · blocked"
                            : region === "checking"
                              ? "Checking…"
                              : region === "unknown"
                                ? "Unavailable"
                                : "Non-US"}
                        </b>
                      </div>
                      <label className="attest">
                        <input
                          type="checkbox"
                          checked={attest}
                          onChange={(e) => S(e.target.checked)}
                        />{" "}
                        <span>
                          I attest I am at least 18 and not a US person or in
                          the US.
                        </span>
                      </label>
                      {demo && (
                        <div className="info-box">
                          Demo location override enabled. This is a simulation,
                          not real eligibility verification.
                        </div>
                      )}
                      <button
                        className="primary wide"
                        disabled={!feasible || blocked || busy}
                        onClick={() =>
                          tx("Mandate approval", "approveMandate", [
                            BigInt(cap * 100),
                            BigInt(reserve * 100),
                            included,
                            true,
                          ])
                        }
                      >
                        {active ? "Update mandate" : "Approve on-chain"} →
                      </button>
                      <button
                        className="outline wide"
                        onClick={() => T("vault")}
                      >
                        Continue to vault →
                      </button>
                      <p className="hint">
                        US persons must not use trading features. IP and
                        self-attestation are not VPN-proof.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          {tab === "vault" && (
            <>
              <div className="page-title">
                <div>
                  <div className="eyebrow">03 / YOUR VAULT</div>
                  <h1>
                    Rules in motion<span className="blue">.</span>
                  </h1>
                  <p>A transparent view of your synthetic index.</p>
                </div>
                <span className="tag">LOCAL ANVIL · 31337</span>
              </div>
              <div className="metrics">
                <div className="panel metric">
                  <small>
                    REFERENCE VALUE <span>↗</span>
                  </small>
                  <strong>{money(total)}</strong>
                  <p>Synthetic NAV · not an execution quote</p>
                </div>
                <div className="panel metric">
                  <small>
                    MANDATE STATUS <span>◈</span>
                  </small>
                  <strong className="metric-status">
                    {active ? "Active" : "Not approved"}
                  </strong>
                  <p>
                    {active
                      ? `${approvedCap}% max · ${approvedReserve}% cash minimum`
                      : "Approve your rules to continue"}
                  </p>
                </div>
                <div className="panel metric">
                  <small>
                    AVAILABLE CASH <span>◷</span>
                  </small>
                  <strong>{money(balances[0])}</strong>
                  <p>
                    {total ? ((balances[0] / total) * 100).toFixed(1) : "0.0"}%
                    of reference value
                  </p>
                </div>
              </div>
              <div className="vault-layout">
                <div>
                  <div className="panel">
                    <div className="panel-head">
                      <div>
                        <h3>Portfolio composition</h3>
                        <p>
                          Token units × multiplier = share-equivalent units.
                        </p>
                      </div>
                      <span className="tag">MOCK B20</span>
                    </div>
                    {symbols.map((s, i) => (
                      <div className="holding" key={s}>
                        <span
                          className="asset-icon"
                          style={{ background: colors[i] }}
                        >
                          {s[0]}
                        </span>
                        <span className="holding-name">
                          <b>{names[i]}</b>
                          <small>
                            {s} · {balances[i + 1].toFixed(2)} tokens ×{" "}
                            {mult[i].toFixed(2)} multiplier ={" "}
                            {(balances[i + 1] * mult[i]).toFixed(2)}{" "}
                            share-equivalent
                          </small>
                        </span>
                        <span className="holding-value">
                          <b>{money(values[i])}</b>
                          <small>{weights[i].toFixed(1)}% of NAV</small>
                        </span>
                      </div>
                    ))}
                    <div className="holding">
                      <span className="asset-icon cash">$</span>
                      <span className="holding-name">
                        <b>Demo cash</b>
                        <small>dUSD · synthetic cash reserve</small>
                      </span>
                      <span className="holding-value">
                        <b>{money(balances[0])}</b>
                        <small>
                          {total
                            ? ((balances[0] / total) * 100).toFixed(1)
                            : "0.0"}
                          % of NAV
                        </small>
                      </span>
                    </div>
                  </div>
                  <div className="panel activity">
                    <div className="panel-head">
                      <div>
                        <h3>Activity</h3>
                        <p>Transactions from this browser session.</p>
                      </div>
                      <span className="tag">ON-CHAIN</span>
                    </div>
                    {activity.length ? (
                      activity.map((x, i) => (
                        <div className="activity-row" key={i}>
                          <span className="activity-icon">↗</span>
                          <span>
                            <b>{x.label}</b>
                            <small>
                              {short(x.hash)} · {x.time}
                            </small>
                          </span>
                          <strong>Confirmed</strong>
                        </div>
                      ))
                    ) : (
                      <div className="empty-line">
                        No transactions yet. Your local activity will appear
                        here.
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <div className="panel side-panel">
                    <div className="eyebrow">DEMO ACTIONS</div>
                    <h3>Test the boundaries</h3>
                    <p className="hint">
                      The deposit follows your approved allocation. The example
                      swaps use the first two names and may be rejected by your
                      rules.
                    </p>
                    <button
                      className="primary wide"
                      disabled={!active || funded || blocked || busy}
                      onClick={demoDeposit}
                    >
                      Deposit demo basket →
                    </button>
                    <button
                      className="outline wide"
                      disabled={!funded || blocked || busy}
                      onClick={() =>
                        tx("Within-bounds rebalance", "rebalance", [
                          d.assets[0],
                          d.assets[1],
                          parseEther("5"),
                          0n,
                        ])
                      }
                    >
                      Rebalance within rules →
                    </button>
                    <button
                      className="outline wide danger-button"
                      disabled={!funded || blocked || busy}
                      onClick={() =>
                        tx("Overweight attempt", "rebalance", [
                          d.assets[0],
                          d.assets[1],
                          parseEther("20"),
                          0n,
                        ])
                      }
                    >
                      Try overweight rebalance ↗
                    </button>
                    <p className="hint">
                      The overweight transaction is expected to revert on-chain.
                    </p>
                    <button
                      className="outline wide"
                      disabled={!funded || blocked || busy || mult[0] >= 1.1}
                      onClick={bumpMultiplier}
                    >
                      Update mock multiplier to 1.10× ↗
                    </button>
                    <p className="hint">
                      Simulate a multiplier change for Northstar Cloud;
                      reference value is not an execution price.
                    </p>
                  </div>
                  <div className="panel side-panel risk">
                    <div className="eyebrow">IMPORTANT CONTEXT</div>
                    <h3>Know what you hold</h3>
                    <p>
                      Coinbase tokenized stocks are certificates, not direct
                      shares. They do not grant issuer voting rights. This mock
                      does not issue or hold real certificates.
                    </p>
                    <p>
                      Unaudited prototype. Not investment advice. NAV may be
                      stale; trading and transfer policies can interrupt
                      activity.
                    </p>
                    <a
                      href="https://docs.base.org/sdks/tokenized-stocks/overview"
                      target="_blank"
                    >
                      Read about tokenized stocks ↗
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}
          <footer>
            <span>BOUNDFOLIO &nbsp; / &nbsp; AN INDEPENDENT PROTOTYPE</span>
            <span>NOT INVESTMENT ADVICE &nbsp; · &nbsp; NO REAL ASSETS</span>
            <button
              onClick={() => {
                G(region === "us" ? "unknown" : "us");
                S(false);
              }}
            >
              Simulate {region === "us" ? "unknown location" : "US block"}
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
