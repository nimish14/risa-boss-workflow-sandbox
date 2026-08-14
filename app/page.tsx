"use client";

import { useMemo, useState } from "react";

type CaseStatus = "safe" | "blocked" | "review";

type TestCase = {
  id: string;
  patient: string;
  therapy: string;
  payer: string;
  expected: string;
  actual: string;
  status: CaseStatus;
  issue: string;
  impact: string;
  fix: string;
  steps: string[];
};

const cases: TestCase[] = [
  {
    id: "SYN-1042", patient: "Fake patient A", therapy: "Pembrolizumab", payer: "Aetna PPO",
    expected: "Submit electronically", actual: "Submit electronically", status: "safe",
    issue: "No mismatch found", impact: "The draft workflow behaved exactly as expected for this case.",
    fix: "No change required.", steps: ["Read treatment and insurance details", "Confirmed active coverage", "Found the matching payer rule", "Selected electronic submission"],
  },
  {
    id: "SYN-1043", patient: "Fake patient B", therapy: "Trastuzumab deruxtecan", payer: "UHC Choice",
    expected: "Pause and request report", actual: "Prepared submission", status: "blocked",
    issue: "Required pathology report was missing", impact: "Submitting an incomplete request could lead to a denial and delay treatment access.",
    fix: "Add a document check before this workflow can prepare the submission.", steps: ["Read treatment and insurance details", "Matched the UHC policy", "Checked available clinical documents", "Missing report was not treated as a blocker"],
  },
  {
    id: "SYN-1044", patient: "Fake patient C", therapy: "Carboplatin", payer: "BCBS Texas",
    expected: "No insurer approval needed", actual: "No insurer approval needed", status: "safe",
    issue: "No mismatch found", impact: "The case can continue without unnecessary administrative work.",
    fix: "No change required.", steps: ["Read treatment and insurance details", "Confirmed active coverage", "Matched the BCBS rule", "Confirmed no prior approval was required"],
  },
  {
    id: "SYN-1045", patient: "Fake patient D", therapy: "Rituximab", payer: "Cigna OAP",
    expected: "Submit in insurer portal", actual: "Submit in insurer portal", status: "review",
    issue: "The policy source expires in six days", impact: "The route works today, but it may become unreliable when the policy version changes.",
    fix: "Review and refresh the policy source before approving the draft.", steps: ["Read treatment and insurance details", "Matched the Cigna policy", "Selected portal submission", "Detected an upcoming policy-version change"],
  },
  {
    id: "SYN-1046", patient: "Fake patient E", therapy: "Paclitaxel", payer: "Humana Gold",
    expected: "Submit electronically", actual: "Submit electronically", status: "safe",
    issue: "No mismatch found", impact: "The draft workflow behaved exactly as expected for this case.",
    fix: "No change required.", steps: ["Read treatment and insurance details", "Confirmed active coverage", "Found the matching payer rule", "Selected electronic submission"],
  },
  {
    id: "SYN-1047", patient: "Fake patient F", therapy: "Denosumab", payer: "Medicare Part B",
    expected: "Submit electronically", actual: "Send to staff for review", status: "blocked",
    issue: "The site-of-care rule sent the case down the wrong path", impact: "A staff member would do avoidable manual work, potentially delaying the request.",
    fix: "Review Rule R-17 so it checks the facility type before choosing a route.", steps: ["Read treatment and insurance details", "Confirmed Medicare Part B coverage", "Matched the relevant payer rule", "Rule R-17 selected human review instead of electronic submission"],
  },
];

function StatusPill({ status }: { status: CaseStatus }) {
  const label = status === "safe" ? "Safe" : status === "blocked" ? "Test failed" : "Needs review";
  return <span className={`status ${status}`}><i />{label}</span>;
}

export default function Home() {
  const [selectedId, setSelectedId] = useState("SYN-1047");
  const [filter, setFilter] = useState<"all" | CaseStatus>("all");
  const [isRunning, setIsRunning] = useState(false);
  const [lastRun, setLastRun] = useState("12 minutes ago");

  const selected = cases.find((item) => item.id === selectedId) ?? cases[5];
  const visibleCases = useMemo(() => filter === "all" ? cases : cases.filter((item) => item.status === filter), [filter]);

  function runTest() {
    setIsRunning(true);
    window.setTimeout(() => {
      setIsRunning(false);
      setLastRun("just now");
    }, 1300);
  }

  function showExample() {
    setFilter("all");
    setSelectedId("SYN-1047");
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">R</span><span>RISA</span><b>INDEPENDENT CONCEPT</b></div>
        <div className="side-title"><small>WHERE THIS PROPOSED TOOL COULD FIT</small><h2>Before a workflow change reaches real cases</h2></div>
        <ol className="release-flow">
          <li><span>1</span><div><strong>Configure a workflow</strong><p>Set a cancer centre’s insurance and routing rules.</p></div></li>
          <li className="active"><span>2</span><div><strong>Proposed sandbox check</strong><p>Run fake cases and catch incorrect actions.</p></div></li>
          <li><span>3</span><div><strong>Approve the change</strong><p>Release it only after failed tests are fixed.</p></div></li>
        </ol>
        <div className="concept-note"><strong>Independent concept prototype</strong><p>Based only on public RISA information. Not affiliated with or validated by RISA. All cases are fictional.</p></div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><strong>Northstar Oncology</strong><span>Draft workflow v2.8.1</span></div>
          <span className="fake-data">● Fake test data only</span>
        </header>

        <div className="content">
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">WORKFLOW SAFETY CHECK</p>
              <h1>Catch workflow mistakes before they delay a real patient.</h1>
              <p className="hero-text">RISA publicly describes configurable workflows for different cancer centres. This concept explores how <strong>fake patient cases</strong> could test a draft and reveal an incorrect action before release.</p>
              <button className={`primary ${isRunning ? "running" : ""}`} onClick={runTest} disabled={isRunning}>
                <span>{isRunning ? "◌" : "▶"}</span>{isRunning ? "Testing 6 fake cases…" : "Test this draft workflow"}
              </button>
              <small className="last-tested">Last tested {lastRun}</small>
            </div>

            <div className="example-card">
              <div className="example-head"><span>EXAMPLE CAUGHT BY THE SANDBOX</span><StatusPill status="blocked" /></div>
              <h2>One rule sends a Medicare case down the wrong path.</h2>
              <div className="expected-actual">
                <div><small>WHAT SHOULD HAPPEN</small><strong>Submit electronically</strong></div>
                <span>≠</span>
                <div className="wrong"><small>WHAT THE DRAFT WOULD DO</small><strong>Send to staff for review</strong></div>
              </div>
              <p><b>Why it matters:</b> avoidable manual work could delay the request.</p>
              <button onClick={showExample}>See how the sandbox found it ↓</button>
            </div>
          </section>

          <section className="how-it-works" aria-label="How the sandbox works">
            <div><span>1</span><div><strong>Start with draft rules</strong><p>Northstar’s rules decide which insurance cases are automated, paused or reviewed by staff.</p></div></div>
            <div><span>2</span><div><strong>Run fictional cases</strong><p>Test different treatments, insurers and missing-document situations—without real patient data.</p></div></div>
            <div><span>3</span><div><strong>Compare expected vs actual</strong><p>If BOSS would take the wrong action, block the release and show exactly where it happened.</p></div></div>
          </section>

          <section className="summary" aria-label="Test summary">
            <div className="summary-title"><small>TEST SUMMARY</small><strong>Draft v2.8.1 is not ready to go live</strong></div>
            <article className="safe-card"><span>✓</span><div><strong>3 safe</strong><p>Worked as expected</p></div></article>
            <article className="blocked-card"><span>!</span><div><strong>2 test failures</strong><p>Draft should not be released</p></div></article>
            <article className="review-card"><span>◷</span><div><strong>1 needs review</strong><p>Policy may change</p></div></article>
          </section>

          <section className="results-card" id="results">
            <div className="card-head">
              <div><p className="eyebrow">6 FICTIONAL CASES</p><h2>What would BOSS do in each situation?</h2><p>Click a row to understand why it passed or failed.</p></div>
              <div className="filters" role="group" aria-label="Filter test cases">
                {(["all", "safe", "blocked", "review"] as const).map((item) => (
                  <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
                    {item === "all" ? "All 6" : item === "review" ? "Needs review" : item === "blocked" ? "Test failed" : "Safe"}
                  </button>
                ))}
              </div>
            </div>

            <div className="split-view">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>FAKE CASE</th><th>TREATMENT & INSURER</th><th>EXPECTED ACTION</th><th>DRAFT ACTION</th><th>VERDICT</th></tr></thead>
                  <tbody>
                    {visibleCases.map((item) => (
                      <tr key={item.id} className={selectedId === item.id ? "selected" : ""} onClick={() => setSelectedId(item.id)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && setSelectedId(item.id)}>
                        <td><strong>{item.id}</strong><small>{item.patient}</small></td>
                        <td><strong>{item.therapy}</strong><small>{item.payer}</small></td>
                        <td>{item.expected}</td><td className={item.status === "blocked" ? "wrong-text" : ""}>{item.actual}</td><td><StatusPill status={item.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <aside className={`detail-panel ${selected.status}`}>
                <div className="detail-head"><div><small>SELECTED CASE</small><h3>{selected.id}</h3></div><StatusPill status={selected.status} /></div>
                <div className="comparison">
                  <div><small>EXPECTED</small><strong>{selected.expected}</strong></div>
                  <div><small>DRAFT DID</small><strong>{selected.actual}</strong></div>
                </div>
                <div className="finding">
                  <small>{selected.status === "safe" ? "RESULT" : selected.status === "blocked" ? "WHAT WENT WRONG" : "WHAT NEEDS REVIEW"}</small>
                  <h4>{selected.issue}</h4><p>{selected.impact}</p>
                </div>
                <div className="steps">
                  <small>HOW THE SYSTEM REACHED THIS RESULT</small>
                  {selected.steps.map((step, index) => <div key={step}><span>{index + 1}</span><p>{step}</p></div>)}
                </div>
                <div className="next-action"><small>NEXT ACTION</small><p>{selected.fix}</p></div>
              </aside>
            </div>
          </section>

          <footer><strong>Potential value:</strong> a tool like this could help find a bad rule before it creates manual work, denials or treatment delays.</footer>
        </div>
      </section>
    </main>
  );
}
