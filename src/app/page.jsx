"use client";
import { useState } from "react";

const scenarios = [
  { label: "Valid simulated transfer", from: "LAB-001", to: "LAB-002", amount: "25.50" },
  { label: "Account ownership mismatch", from: "LAB-002", to: "LAB-001", amount: "25.50" },
  { label: "Invalid amount", from: "LAB-001", to: "LAB-002", amount: "0" },
  { label: "Insufficient balance", from: "LAB-001", to: "LAB-002", amount: "1001" },
];

export default function Home() {
  const [scenario, setScenario] = useState(0);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run() {
    setBusy(true); setResult(null); setError("");
    try {
      const { from, to, amount } = scenarios[scenario];
      const response = await fetch("/api-simulation", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, amount })
      });
      if (!response.ok) throw new Error("Simulation request failed");
      setResult(await response.json());
    } catch { setError("Unable to run the local simulation."); }
    finally { setBusy(false); }
  }
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-3">
          <p className="text-emerald-400 tracking-widest text-sm">APPLICATION SECURITY / CONTROL LAB</p>
          <h1 className="text-4xl font-bold">SecureBank</h1>
          <p className="text-slate-300">Compare insecure design patterns with testable defensive controls.</p>
          <p className="rounded border border-amber-700 bg-amber-950 p-3 text-amber-200 text-sm">Local educational simulation. No real accounts, authentication, database, or money. Do not deploy this historical project publicly.</p>
        </header>
        <section className="rounded-xl border border-slate-700 bg-slate-900 p-6 space-y-4">
          <h2 className="text-xl font-semibold">01 / Transfer control simulator</h2>
          <p className="text-slate-300 text-sm">Fixed fictional server-side actor: demo-analyst. LAB-001 balance: 1,000.00 simulated units. Every request starts from the same fixture.</p>
          <label className="block" htmlFor="scenario">Choose a scenario</label>
          <select id="scenario" disabled={busy} value={scenario} onChange={e => { setScenario(Number(e.target.value)); setResult(null); setError(""); }} className="w-full rounded bg-slate-800 border border-slate-600 p-3">
            {scenarios.map((s, i) => <option key={s.label} value={i}>{s.label}</option>)}
          </select>
          <p className="font-mono text-sm">{scenarios[scenario].from} → {scenarios[scenario].to} / {scenarios[scenario].amount}</p>
          <button disabled={busy} onClick={run} className="rounded bg-emerald-600 px-4 py-3 font-semibold disabled:opacity-50">{busy ? "Running…" : "Evaluate controls"}</button>
          {error && <p role="alert" className="text-amber-300">{error}</p>}
          {result && <div aria-live="polite" className="space-y-3">
            <p className={result.allowed ? "text-emerald-400 font-bold" : "text-amber-300 font-bold"}>{result.allowed ? "ALLOWED IN SIMULATION" : "DENIED"} — {result.reason}</p>
            <pre className="overflow-auto rounded bg-slate-950 p-4 text-xs">{JSON.stringify(result, null, 2)}</pre>
          </div>}
        </section>
        <section className="rounded-xl border border-slate-700 bg-slate-900 p-6 space-y-4">
          <h2 className="text-xl font-semibold">02 / Design review</h2>
          {[
            ["Client-controlled identity", "Use verified server identity; this lab models it with a fixed fixture."],
            ["Unbounded transaction input", "Check exact currency format, ownership, destination and available balance."],
            ["Sensitive log payloads", "Return only allowlisted action, outcome and reason fields."],
            ["Raw HTML insertion", "Render untrusted text as React text, not HTML."],
            ["Encoded browser token", "Do not treat base64 as authentication; this simulator uses no tokens."]
          ].map(([before, after]) => <div key={before} className="border-t border-slate-700 pt-3"><p className="text-amber-300">{before}</p><p className="text-slate-200">{after}</p></div>)}
          <p className="text-xs text-slate-400">The historical intentionally insecure source is preserved in the repository as a non-routed reference. This lab is not a complete secure banking system.</p>
        </section>
      </div>
    </main>
  );
}
