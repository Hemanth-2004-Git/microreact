import "../senzai.css";
import { useScrollChoreography } from "../hooks/useScrollChoreography";
import { SENZAI_LOGO, INFINITE_LOGO } from "../assets/logos";

const TICK_SVG = (() => {
  const N = 60;
  const lines: string[] = [];
  for (let i = 0; i < N; i++) {
    const angle = (i / N) * 360;
    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const big = i % 5 === 0;
    const r0 = 200;
    const r1 = r0 - (big ? 10 : 5);
    lines.push(
      `<line x1="${(r0 * cos).toFixed(2)}" y1="${(r0 * sin).toFixed(2)}" x2="${(r1 * cos).toFixed(2)}" y2="${(r1 * sin).toFixed(2)}" />`
    );
  }
  return lines.join("");
})();

export default function Home() {
  useScrollChoreography();

  return (
    <>
      {/* ============================================================
          PERSISTENT 3D SCENE — fixed behind everything
          ============================================================ */}
      <div className="world" aria-hidden="true">

        {/* Deep starfield + grid floor */}
        <div className="world-bg">
          <div className="world-stars" />
          <div className="world-grid" />
          <div className="world-glow world-glow-a" />
          <div className="world-glow world-glow-b" />
          <div className="world-glow world-glow-c" />
        </div>

        {/* The Govern Ring */}
        <div className="govern-ring">
          <svg viewBox="-220 -220 440 440" className="govern-ring-svg">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%"   stopColor="#47B1BF" />
                <stop offset="50%"  stopColor="#2B75A9" />
                <stop offset="100%" stopColor="#152670" />
              </linearGradient>
              <linearGradient id="ringGrad2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#5DC8D6" stopOpacity={0} />
                <stop offset="50%"  stopColor="#5DC8D6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#5DC8D6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <circle r={200} fill="none" stroke="url(#ringGrad)" strokeWidth={1} opacity={0.55} />
            <circle r={170} fill="none" stroke="rgba(71,177,191,.18)" strokeWidth={1} strokeDasharray="2 6" />
            <circle r={140} fill="none" stroke="rgba(71,177,191,.12)" strokeWidth={1} />
            <g className="ring-ticks" stroke="rgba(71,177,191,.55)" strokeWidth={1}
               dangerouslySetInnerHTML={{ __html: TICK_SVG }} />
            <g className="ring-badges" fontFamily="'Space Grotesk', sans-serif" fontSize={7} fontWeight={700}
               letterSpacing={1.2} fill="rgba(93,200,214,.85)">
              <text x={0} y={-208} textAnchor="middle">GOVERN</text>
              <text x={208} y={2} textAnchor="middle" transform="rotate(90 208 2)">AUDIT</text>
              <text x={0} y={216} textAnchor="middle">POLICY</text>
              <text x={-208} y={2} textAnchor="middle" transform="rotate(-90 -208 2)">APPROVE</text>
            </g>
            <circle r={200} fill="none" stroke="url(#ringGrad2)" strokeWidth={2}
                    strokeDasharray="60 1200" className="ring-sweep" />
          </svg>
        </div>

        {/* The Loop — 5 stage nodes */}
        <div className="loop-orbit">
          {[
            { angle: "-90deg", node: "decide",     label: "01 · Decide" },
            { angle: "-18deg", node: "design",     label: "02 · Design" },
            { angle: "54deg",  node: "accelerate", label: "03 · Accelerate" },
            { angle: "126deg", node: "govern",     label: "04 · Govern" },
            { angle: "198deg", node: "reuse",      label: "05 · Reuse" },
          ].map((n) => (
            <div
              key={n.node}
              className="loop-node"
              data-node={n.node}
              style={{ "--angle": n.angle } as React.CSSProperties}
            >
              <div className="loop-node-dot" />
              <div className="loop-node-label">{n.label}</div>
            </div>
          ))}
        </div>

        {/* Senzai mark at the core */}
        <div className="world-core">
          <img src={SENZAI_LOGO} alt="" />
        </div>

        {/* Layered floating depth chips */}
        <div className="depth-layer depth-far">
          <span className="depth-chip">Stage gate · Blueprint #14</span>
          <span className="depth-chip">CVE scan complete</span>
          <span className="depth-chip">SenzScore 82</span>
          <span className="depth-chip">PHI masking · enforced</span>
          <span className="depth-chip">Owner assigned</span>
          <span className="depth-chip">Audit trace linked</span>
        </div>
        <div className="depth-layer depth-mid">
          <span className="depth-chip lit">Reuse match found</span>
          <span className="depth-chip">HIPAA · HITRUST</span>
          <span className="depth-chip">Sprint 2 of 3</span>
          <span className="depth-chip">142 tests passing</span>
        </div>
      </div>

      {/* ============================================================
          NAV
          ============================================================ */}
      <header className="nav">
        <a className="nav-brand" href="#top" aria-label="SENZAI">
          <img src={SENZAI_LOGO} alt="SENZAI" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#problem">Why Senzai</a>
          <a href="#decide">Decide</a>
          <a href="#design">Design</a>
          <a href="#accelerate">Accelerate</a>
          <a href="#govern">Govern</a>
          <a href="#reuse">Reuse</a>
        </nav>
        <a className="nav-cta" href="#cta">Request Demo<span aria-hidden="true">→</span></a>
      </header>

      {/* ============================================================
          MAIN
          ============================================================ */}
      <main id="top">

        {/* ---- HERO ---- */}
        <section className="stage stage-hero" data-stage-id="hero" id="hero">
          <div className="stage-inner hero-inner">
            <div className="hero-eyebrow">
              <span className="dot" />
              Infinite's Enterprise AI Delivery Operating System
            </div>
            <h1 className="hero-title">
              AI, Designed for Decisions.<br />
              <span className="grad">Built to Deliver.</span>
            </h1>
            <p className="hero-sub">
              From raw idea to governed AI outcome — one continuous loop.
              Scored. Blueprinted. Built. Governed. Every output a reusable asset.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#cta">Request a Demo<span aria-hidden="true">→</span></a>
              <a className="btn btn-ghost" href="#problem">Explore the Platform</a>
            </div>
            <div className="hero-tags">
              <span>Governance by Design</span>
              <span>Decision-to-Build in Minutes</span>
              <span>Enterprise AI System of Record</span>
            </div>
            <div className="hero-scroll-cue">
              <span>Scroll</span>
              <i />
            </div>
          </div>
        </section>

        {/* ---- PROBLEM ---- */}
        <section className="stage stage-problem" data-stage-id="problem" id="problem">
          <div className="stage-inner">
            <div className="section-head">
              <div className="eyebrow">Why Senzai</div>
              <h2>Enterprise AI deserves<br />an operating system of its own.</h2>
            </div>
            <div className="problem-grid">
              <article className="problem-card" style={{ "--i": 0 } as React.CSSProperties}>
                <div className="problem-num">01</div>
                <h3>No single source of truth</h3>
                <p>Without a governed Blueprint, every team interprets intent differently. Context drifts across runs, tools, and people — outputs diverge from what the business actually needed.</p>
              </article>
              <article className="problem-card" style={{ "--i": 1 } as React.CSSProperties}>
                <div className="problem-num">02</div>
                <h3>Generic context, generic output</h3>
                <p>AI without domain knowledge — industry patterns, client constraints, compliance rules — produces generic results. Precision requires context baked in from the start, not patched on later.</p>
              </article>
              <article className="problem-card" style={{ "--i": 2 } as React.CSSProperties}>
                <div className="problem-num">03</div>
                <h3>Speed without governance</h3>
                <p>Ungoverned AI velocity creates security gaps, audit failures, and technical debt that compounds faster than the code itself. Faster is only better when it's also governed.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ---- LOOP REVEAL ---- */}
        <section className="stage stage-loop" data-stage-id="loop" id="loop">
          <div className="stage-inner stage-narrow" style={{ margin: 0, padding: "0 50px" }}>
            <div className="section-head section-head-center" style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="eyebrow" style={{ justifyContent: "center" }}>The SENZAI Loop</div>
              <h2>One continuous operating loop<br />from demand to delivery.</h2>
              <p className="lede" style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
                SENZAI centralizes intake, portfolio governance, blueprinting, factory execution, and reusable AI assets in one controlled system. Five stages. One ring of governance around all of them.
              </p>
            </div>
          </div>
        </section>

        {/* ---- DECIDE ---- */}
        <section className="stage stage-decide" data-stage-id="decide" id="decide">
          <div className="stage-inner split">
            <div className="split-copy">
              <div className="eyebrow">01 · Decide</div>
              <h2>Score every idea.<br />Build only the right ones.</h2>
              <p className="lede">
                Opportunity Radar surfaces and scores AI initiatives across value, feasibility, readiness, and compliance. Every idea is routed — Build, Validate, Explore, or Defer — before a single sprint is planned.
              </p>
              <ul className="bullets">
                <li>
                  <div>
                    <strong>Multi-dimension scoring at intake.</strong>
                    <span> Value · Feasibility · Readiness · Compliance — a clear signal before any commitment.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Visual opportunity landscape.</strong>
                    <span> Interactive radar heatmap. Spot patterns, verticals, and priorities your leadership can act on.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Routed into Portfolio Pipeline.</strong>
                    <span> Promoted ideas flow directly into the governed pipeline — Idea → Validating → Blueprinted → In Factory → Live.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="split-art">
              <div className="screen tilt">
                <div className="screen-bar">
                  <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                  <span className="screen-title">AI Opportunity Radar</span>
                </div>
                <div className="screen-body screen-body-light">
                  <div className="radar-head">
                    <div>
                      <div className="radar-eye">Opportunity Intelligence</div>
                      <div className="radar-title">AI Opportunity Radar</div>
                      <div className="radar-sub">Explore AI opportunities. Click any point to see details.</div>
                    </div>
                    <button className="radar-cta" style={{ backgroundColor: "rgb(246,249,252)" }} />
                  </div>
                  <div className="radar-filters">
                    <span className="radar-fl">Filter:</span>
                    <span className="radar-chip">All Verticals ▾</span>
                    <span className="radar-chip">All Stages ▾</span>
                    <span className="radar-chip radar-chip-count">20 opportunities</span>
                  </div>
                  <div className="radar-wrap">
                    <div className="radar-canvas">
                      <svg viewBox="-110 -110 220 220" className="radar-svg" preserveAspectRatio="xMidYMid meet">
                        <circle r={100} fill="none" stroke="#22C55E" strokeWidth={0.6} opacity={0.55} />
                        <circle r={75}  fill="none" stroke="#F59E0B" strokeWidth={0.5} strokeDasharray="2 2" opacity={0.5} />
                        <circle r={50}  fill="none" stroke="#3B82F6" strokeWidth={0.5} strokeDasharray="2 2" opacity={0.5} />
                        <circle r={25}  fill="none" stroke="#3B82F6" strokeWidth={0.5} strokeDasharray="2 2" opacity={0.5} />
                        <line x1={-110} y1={0} x2={110} y2={0} stroke="#CBD5E1" strokeWidth={0.4} />
                        <line x1={0} y1={-110} x2={0} y2={110} stroke="#CBD5E1" strokeWidth={0.4} />
                        <text x={0}    y={-105} textAnchor="middle" fontSize={6} fill="#475569" fontFamily="Inter">Feasibility</text>
                        <text x={105}  y={2}    textAnchor="end"    fontSize={6} fill="#475569" fontFamily="Inter">Value</text>
                        <text x={0}    y={115}  textAnchor="middle" fontSize={6} fill="#475569" fontFamily="Inter">Compliance</text>
                        <text x={-105} y={2}    textAnchor="start"  fontSize={6} fill="#475569" fontFamily="Inter">Readiness</text>
                        <text x={-65}  y={-55}  fontSize={4.5} fill="#3B82F6" fontFamily="Inter">Explore</text>
                        <text x={-30}  y={-32}  fontSize={4.5} fill="#F59E0B" fontFamily="Inter">Validate</text>
                        <text x={20}   y={-12}  fontSize={4.5} fill="#94A3B8" fontFamily="Inter">Build</text>
                        <text x={65}   y={-12}  fontSize={4.5} fill="#22C55E" fontFamily="Inter">Scale</text>
                        <g>
                          <circle cx={48}  cy={-58} r={3.5} fill="#22C55E" />
                          <circle cx={62}  cy={-42} r={3.5} fill="#3B82F6" />
                          <circle cx={74}  cy={-30} r={3.5} fill="#475569" />
                          <circle cx={80}  cy={-22} r={3.5} fill="#475569" />
                          <circle cx={34}  cy={-26} r={3.5} fill="#3B82F6" />
                          <circle cx={40}  cy={-12} r={3.5} fill="#F59E0B" />
                          <circle cx={-12} cy={-50} r={3.5} fill="#475569" />
                          <circle cx={14}  cy={-22} r={3.5} fill="#A855F7" />
                          <circle cx={22}  cy={-30} r={3.5} fill="#22C55E" />
                          <circle cx={-30} cy={0}   r={3.5} fill="#3B82F6" />
                          <circle cx={-8}  cy={14}  r={3.5} fill="#A855F7" />
                          <circle cx={-15} cy={34}  r={3.5} fill="#3B82F6" />
                          <circle cx={-58} cy={46}  r={3.5} fill="#22C55E" />
                          <circle cx={-50} cy={48}  r={3.5} fill="#F59E0B" />
                          <circle cx={-44} cy={38}  r={3.5} fill="#22C55E" />
                          <circle cx={-22} cy={44}  r={3.5} fill="#F59E0B" />
                          <circle cx={14}  cy={58}  r={3.5} fill="#A855F7" />
                        </g>
                      </svg>
                      <div className="radar-legend">
                        <span><i style={{ background: "#3B82F6" }} />Payor</span>
                        <span><i style={{ background: "#22C55E" }} />Provider</span>
                        <span><i style={{ background: "#A855F7" }} />Life Sciences</span>
                        <span><i style={{ background: "#F59E0B" }} />Medtech</span>
                        <span><i style={{ background: "#475569" }} />Cross-Industry</span>
                      </div>
                    </div>
                    <div className="radar-list">
                      <div className="radar-list-h">Opportunities</div>
                      <div className="radar-item"><div className="ri-t">Claims Adjudication Automation</div><div className="ri-s">Payor · Operations</div><div className="ri-bars"><span className="rib" /><span className="rib short" /><span className="ri-tag tag-am">Validate</span></div></div>
                      <div className="radar-item"><div className="ri-t">Member Engagement Personalization</div><div className="ri-s">Payor · CX</div><div className="ri-bars"><span className="rib" /><span className="rib" /><span className="ri-tag tag-bl">Build</span></div></div>
                      <div className="radar-item"><div className="ri-t">Fraud Detection Enhancement</div><div className="ri-s">Payor · Risk</div><div className="ri-bars"><span className="rib long" /><span className="rib short" /><span className="ri-tag tag-gy">Explore</span></div></div>
                      <div className="radar-item"><div className="ri-t">Network Optimization AI</div><div className="ri-s">Payor · Strategy</div><div className="ri-bars"><span className="rib" /><span className="rib short" /><span className="ri-tag tag-gy">Explore</span></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- DESIGN ---- */}
        <section className="stage stage-design" data-stage-id="design" id="design">
          <div className="stage-inner split split-flip">
            <div className="split-copy">
              <div className="eyebrow">02 · Design</div>
              <h2>One Blueprint.<br />Every agent builds from it.</h2>
              <p className="lede">
                Blueprint Studio turns intent into a governed specification — 14 sections covering architecture, domain context, compliance, governance gates, and test contracts. Frozen at approval. Immutable in the Factory. The single source of truth for everything downstream.
              </p>
              <ul className="bullets">
                <li>
                  <div>
                    <strong>Domain and client context, built in.</strong>
                    <span> Healthcare logic, financial rules, client-specific constraints — precision from the start, not retrofitted.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Three governance gates.</strong>
                    <span> Blueprint only enters Factory after passing structured approval. No unapproved build ever runs.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>New Build and Modernize modes.</strong>
                    <span> Same governed Blueprint process — different starting points. Greenfield or existing system transformation.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="split-art">
              <div className="screen tilt tilt-flip">
                <div className="screen-bar">
                  <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                  <span className="screen-title">Blueprint Studio</span>
                </div>
                <div className="screen-body screen-body-light">
                  <div className="bp-steps">
                    <div className="bp-step"><div className="bp-step-n done">✓</div><div className="bp-step-l">Intake</div></div>
                    <div className="bp-step"><div className="bp-step-n done">✓</div><div className="bp-step-l">Generating</div></div>
                    <div className="bp-step"><div className="bp-step-n act">3</div><div className="bp-step-l">Blueprint</div></div>
                    <div className="bp-step"><div className="bp-step-n wait">4</div><div className="bp-step-l">Governance</div></div>
                    <div className="bp-step"><div className="bp-step-n wait">5</div><div className="bp-step-l">Export</div></div>
                  </div>
                  <div className="bp-row done"><div className="bp-row-num">01 · EXECUTIVE SUMMARY</div><div className="bp-row-title">Claims Auto-Adjudication Agent</div><div className="bp-row-val">99.5% accuracy target · Payor vertical</div></div>
                  <div className="bp-row done"><div className="bp-row-num">03 · DOMAIN CONTEXT</div><div className="bp-row-title">Healthcare · HIPAA · HITRUST</div><div className="bp-row-val">PHI masking required · client-specific constraints</div></div>
                  <div className="bp-row done"><div className="bp-row-num">06 · AGENT ARCHITECTURE</div><div className="bp-row-title">Agentic · Planner → Builder → Verifier</div><div className="bp-row-val">Orchestration pattern · multi-agent</div></div>
                  <div className="bp-row done"><div className="bp-row-num">09 · TEST CONTRACT</div><div className="bp-row-title">142 test cases · 85% coverage target</div><div className="bp-row-val">Functional + security validation included</div></div>
                  <div className="bp-score">
                    <div>
                      <div className="bps-l">SenzScore</div>
                      <div className="bps-d">8 dimensions · Approved</div>
                    </div>
                    <div className="bps-right">
                      <div className="bps-bars">
                        <span style={{ height: 22 }} className="hi" /><span style={{ height: 18 }} className="hi" />
                        <span style={{ height: 20 }} className="hi" /><span style={{ height: 14 }} />
                        <span style={{ height: 19 }} className="hi" /><span style={{ height: 12 }} />
                        <span style={{ height: 16 }} className="hi" /><span style={{ height: 21 }} className="hi" />
                      </div>
                      <div className="bps-v">82</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- ACCELERATE ---- */}
        <section className="stage stage-accelerate" data-stage-id="accelerate" id="accelerate">
          <div className="stage-inner split">
            <div className="split-copy">
              <div className="eyebrow">03 · Accelerate</div>
              <h2>From Blueprint<br />to running POC — in days.</h2>
              <p className="lede">
                Agent Factory orchestrates multi-agent execution directly from the Blueprint. DevSenz, TestSenz, DataSenz, and SecureSenz build, test, and validate in coordinated sprints — with full file-level visibility, human checkpoints, and IDE handoff.
              </p>
              <ul className="bullets">
                <li>
                  <div>
                    <strong>Blueprint-driven execution.</strong>
                    <span> Every agent reads from the same frozen spec. No drift. No context loss between sprints.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Human checkpoint after planning.</strong>
                    <span> Every build is spec-gated. No surprise outputs, no unapproved runs.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Full POC, not scaffolding.</strong>
                    <span> The deliverable is a viewable, runnable product — not a code outline. Refine conversationally with agents before final push.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>IDE handoff with user stories.</strong>
                    <span> Push to Cursor, VS Code, or IntelliJ. Epics, stories, and sprint structure included — your team picks up exactly where SENZAI left off.</span>
                  </div>
                </li>
              </ul>
              <div className="agents">
                <div className="agent-card">
                  <div className="agent-name"><span className="agent-prefix">Dev</span>Senz</div>
                  <div className="agent-role">Build Agent</div>
                  <p>Generates production code from Blueprint spec. File-by-file visibility. Spec-driven. No guesswork.</p>
                </div>
                <div className="agent-card">
                  <div className="agent-name"><span className="agent-prefix">Test</span>Senz</div>
                  <div className="agent-role">Quality + Review Agent</div>
                  <p>Writes and runs test suites against the Test Contract. Reviews code quality. Coverage enforced before push.</p>
                </div>
                <div className="agent-card">
                  <div className="agent-name"><span className="agent-prefix">Data</span>Senz</div>
                  <div className="agent-role">Data Engineering Agent</div>
                  <p>Pipelines, schemas, migrations, integrations. PHI and PII handling built in from the Blueprint.</p>
                </div>
                <div className="agent-card">
                  <div className="agent-name"><span className="agent-prefix">Secure</span>Senz</div>
                  <div className="agent-role">Security Agent</div>
                  <p>SAST, CVE scanning, compliance checks at every stage. Security is not a post-build step.</p>
                </div>
              </div>
            </div>
            <div className="split-art">
              <div className="screen tilt">
                <div className="screen-bar">
                  <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                  <span className="screen-title">Agent Factory · Sprint 2 / 3</span>
                </div>
                <div className="screen-body screen-body-light">
                  <div className="fac-phases">
                    <div className="fp done">✓ Planner</div>
                    <div className="fp active">Builder</div>
                    <div className="fp">Verifier</div>
                  </div>
                  <div className="fac-row"><span className="fr-dot done" /><span className="fr-name"><b>Dev</b>Senz</span><span className="fr-file">claims_handler.py · done</span></div>
                  <div className="fac-row"><span className="fr-dot run" /><span className="fr-name"><b>Test</b>Senz</span><span className="fr-file">test_eligibility.py · running…</span></div>
                  <div className="fac-row"><span className="fr-dot run" /><span className="fr-name"><b>Secure</b>Senz</span><span className="fr-file">CVE scan · 2 flagged, remediating</span></div>
                  <div className="fac-row"><span className="fr-dot wait" /><span className="fr-name"><b>Data</b>Senz</span><span className="fr-file">queued · data layer Sprint 3</span></div>
                  <div className="fac-section">Sprint Plan · Jira Synced</div>
                  <div className="fac-block">
                    Epic 1 · Core claims engine (8 stories) ✓<br />
                    Epic 2 · Integration layer (6 stories) · in progress<br />
                    Epic 3 · Compliance hardening (4 stories) · queued
                  </div>
                  <div className="fac-out">✓ POC preview ready · Push to IDE → Cursor / VS Code / IntelliJ</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- GOVERN ---- */}
        <section className="stage stage-govern" data-stage-id="govern" id="govern">
          <div className="stage-inner split split-flip">
            <div className="split-copy">
              <div className="eyebrow">04 · Govern</div>
              <h2>Nothing ships<br />without a trail.</h2>
              <p className="lede">
                Portfolio is the system of record for every idea, Blueprint, build, and agent. Stage gates enforce accountability at every transition. Audit trails are immutable. Govern is not a dashboard — it is the operating system itself.
              </p>
              <ul className="bullets">
                <li>
                  <div>
                    <strong>Stage gates at every transition.</strong>
                    <span> Radar → Blueprint → Factory → Marketplace. Nothing advances without structured approval.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Full lineage, always.</strong>
                    <span> Who ideated it. Who approved the Blueprint. Which agents built it. What changed. One place.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>ROI visible to leadership.</strong>
                    <span> Initiatives in flight, agents shipped, hours saved — live, without a separate reporting layer.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="split-art">
              <div className="screen tilt tilt-flip">
                <div className="screen-bar">
                  <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                  <span className="screen-title">Portfolio · Govern</span>
                </div>
                <div className="screen-body screen-body-light">
                  <div className="pf-head">
                    <div>
                      <div className="pf-eye">AI Pipeline</div>
                      <div className="pf-title">Portfolio</div>
                      <div className="pf-sub">Manage AI initiatives across the lifecycle</div>
                    </div>
                    <button className="pf-cta" style={{ backgroundColor: "rgb(246,249,252)" }}>+ New Use Case</button>
                  </div>
                  <div className="pf-tools">
                    <span className="pf-seg active">▦ Board</span>
                    <span className="pf-seg">≡ List</span>
                    <span className="pf-search">Search…</span>
                    <span className="pf-filter">All Domains ▾</span>
                  </div>
                  <div className="pf-board">
                    <div className="pf-col">
                      <div className="pf-h pf-h-idea">Idea <span>13</span></div>
                      <div className="pf-card"><div className="pf-t">Auth lookup tool for US payer</div><div className="pf-d">Finance</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">RAG</span></div></div>
                      <div className="pf-card"><div className="pf-t">Enterprise Search Enhancement</div><div className="pf-d">Customer Experience</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">RAG</span></div></div>
                    </div>
                    <div className="pf-col">
                      <div className="pf-h pf-h-val">Validating <span>6</span></div>
                      <div className="pf-card pf-card-val"><div className="pf-t">AI in Financial Services — Autonomous Credit…</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Agentic</span></div></div>
                      <div className="pf-card pf-card-val"><div className="pf-t">Real-Time Fraud Detection and…</div><div className="pf-d">Procurement</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Agentic</span></div></div>
                    </div>
                    <div className="pf-col">
                      <div className="pf-h pf-h-bp">Blueprinted <span>203</span></div>
                      <div className="pf-card pf-card-bp"><div className="pf-t">AI-Powered Employee Helpdesk</div><div className="pf-d">Customer Experience</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Hybrid</span></div></div>
                      <div className="pf-card pf-card-bp"><div className="pf-t">AI-Powered Employee Helpdesk</div><div className="pf-d">Research &amp; Development</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Agentic</span></div></div>
                    </div>
                    <div className="pf-col">
                      <div className="pf-h pf-h-fac">In Factory <span>35</span></div>
                      <div className="pf-card pf-card-fac"><div className="pf-t">Employee leave management</div><div className="pf-d">HR &amp; People</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Automation</span></div></div>
                      <div className="pf-card pf-card-fac"><div className="pf-t">Meeting notes summarizer</div><div className="pf-d">IT &amp; Security</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Automation</span></div></div>
                    </div>
                    <div className="pf-col">
                      <div className="pf-h pf-h-live">Live <span>8</span></div>
                      <div className="pf-card pf-card-live"><div className="pf-t">AI-based Resume Screening System</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">RAG</span></div></div>
                      <div className="pf-card pf-card-live"><div className="pf-t">D365 journal Process engine</div><div className="pf-d">Data &amp; Analytics</div><div className="pf-tags"><span className="pf-tag tag-bl">Build</span><span className="pf-tag tag-bl">Agentic</span></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- REUSE / MARKETPLACE ---- */}
        <section className="stage stage-reuse" data-stage-id="reuse" id="reuse">
          <div className="stage-inner split">
            <div className="split-copy">
              <div className="eyebrow">05 · Reuse</div>
              <h2>Every output becomes<br />a reusable asset.</h2>
              <p className="lede">
                Every POC the Factory produces, every agent that runs — lands in the Marketplace. The next team starts from a proven foundation. The more SENZAI delivers, the faster every future delivery becomes.
              </p>
              <ul className="bullets">
                <li>
                  <div>
                    <strong>Reuse scan before every Blueprint.</strong>
                    <span> SENZAI checks Marketplace before generating anything new. Reuse first. Build second. Always.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Agents, POCs, tools, and patterns.</strong>
                    <span> Senz agents available standalone. Completed POCs as accelerators. Governed connectors your teams can trust out of the box.</span>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Continuously enriched by every delivery.</strong>
                    <span> Each Factory run adds to Marketplace. The enterprise AI flywheel compounds with every initiative.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="split-art">
              <div className="screen tilt">
                <div className="screen-bar">
                  <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                  <span className="screen-title">Marketplace</span>
                </div>
                <div className="screen-body screen-body-light">
                  <div className="mk-banner">↩ 2 Marketplace matches found for current Blueprint</div>
                  <div className="mk-grid">
                    <div className="mk-card"><div className="mk-cat">POC</div><div className="mk-name">Claims Adjudication Agent</div><span className="mk-tag tag-em">Production</span></div>
                    <div className="mk-card"><div className="mk-cat">Agent</div><div className="mk-name">DevSenz</div><span className="mk-tag tag-in">Standalone</span></div>
                    <div className="mk-card"><div className="mk-cat">Tool</div><div className="mk-name">AI Readiness Assessment</div><span className="mk-tag tag-em">Production</span></div>
                    <div className="mk-card"><div className="mk-cat">Pattern</div><div className="mk-name">HIPAA Connector Template</div><span className="mk-tag tag-em">Governed</span></div>
                    <div className="mk-card"><div className="mk-cat">Tool</div><div className="mk-name">ROI Calculator</div><span className="mk-tag tag-em">Production</span></div>
                    <div className="mk-card"><div className="mk-cat">Agent</div><div className="mk-name">SecureSenz</div><span className="mk-tag tag-in">Standalone</span></div>
                  </div>
                  <div className="mk-foot">38 assets · enriched by every Factory delivery</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- TESTIMONIALS ---- */}
        <section className="stage stage-testimonials" data-stage-id="testimonials" id="testimonials">
          <div className="stage-inner">
            <div className="section-head section-head-center">
              <div className="eyebrow">From our clients</div>
              <h2>The first AI delivery system<br />built for governance from day one.</h2>
            </div>
            <div className="testi-grid">
              <article className="testi">
                <p>"SENZAI gave us something we didn't have before — a single place where business intent and technical execution stay in sync. From the first idea to the deployed outcome."</p>
                <div className="testi-who">James Kirk</div>
                <div className="testi-role">CTO, Global Healthcare Enterprise</div>
              </article>
              <article className="testi">
                <p>"The governance piece changed how we operate. Every agent that ships has a traceable Blueprint behind it. Our compliance team finally trusts what engineering is building."</p>
                <div className="testi-who">Marcus Chen</div>
                <div className="testi-role">VP Engineering, Payor Major</div>
              </article>
              <article className="testi">
                <p>"We went from a 12-week delivery cycle to a full runnable POC in days. The second build was faster than the first. The Marketplace is the part nobody else has thought about."</p>
                <div className="testi-who">John Smith</div>
                <div className="testi-role">Head of AI, Major Healthcare Group</div>
              </article>
            </div>
          </div>
        </section>

        {/* ---- CTA ---- */}
        <section className="stage stage-cta" data-stage-id="cta" id="cta">
          <div className="stage-inner cta-inner">
            <div className="eyebrow">SENZAI</div>
            <h2>From idea to governed outcome.<br /><span className="grad">In days, not quarters.</span></h2>
            <p className="lede">
              See SENZAI in action — the loop that turns enterprise AI demand into production-ready, reusable, governed outcomes.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="mailto:senzai@infinite.com?subject=SENZAI%20Demo%20Request">Request a Demo<span aria-hidden="true">→</span></a>
              <a className="btn btn-ghost" href="#hero">Back to Top</a>
            </div>
            <div className="cta-tag">Decide · Design · Accelerate · Govern</div>
          </div>
        </section>

        {/* ---- FOOTER ---- */}
        <footer className="site-foot">
          <div className="foot-inner">
            <div className="foot-brand">
              <img src={SENZAI_LOGO} alt="SENZAI" />
              <div>
                <div className="foot-name">SENZAI</div>
                <div className="foot-parent">
                  by
                  <img src={INFINITE_LOGO} alt="Infinite" />
                </div>
              </div>
            </div>
            <ul className="foot-links">
              <li><a href="#decide">Platform</a></li>
              <li><a href="#accelerate">Agent Factory</a></li>
              <li><a href="#reuse">Marketplace</a></li>
              <li><a href="mailto:senzai@infinite.com">Contact</a></li>
            </ul>
            <div className="foot-copy">© 2026 Infinite Computer Solutions</div>
          </div>
        </footer>

      </main>
    </>
  );
}
