(() => {
  const SITE_DEMO = {"demo_label": "Expert & Insight Index", "demo_preset_only": false, "demo_types": [{"id": "experts", "label": "Subject Experts"}, {"id": "insights", "label": "Captured Insights"}, {"id": "sessions", "label": "Office Hours"}], "demo_items": [{"name": "Nadia Koury · Cloud FinOps Principal", "provider": "Cloud FinOps · Zurich / UTC+1", "detail": "Specializes in multi-cloud commitment portfolios, GPU cluster autoscaling, and unit-cost attribution.", "price": "Available Now", "meta": "SME-101 · 14 verified playbooks", "badge": "Cloud FinOps", "types": ["experts"]}, {"name": "Soren Lindqvist · Global Compliance Counsel", "provider": "Compliance · Stockholm / UTC+1", "detail": "Guides enterprise DPA redlines, ISO 27001 evidence mapping, and cross-border subprocessor audits.", "price": "Office Hours", "meta": "SME-102 · 11 verified playbooks", "badge": "Compliance", "types": ["experts"]}, {"name": "Mei-Ling Tan · Supply Chain Architect", "provider": "Supply Chain · Singapore / UTC+8", "detail": "Leads dual-sourcing resilience models, port disruption buffers, and cold-chain SLA diagnostics.", "price": "Available Now", "meta": "SME-103 · 9 verified playbooks", "badge": "Supply Chain", "types": ["experts"]}, {"name": "Spot-to-On-Demand GPU Fallback Thresholds", "provider": "Captured by Nadia Koury · Cloud FinOps", "detail": "Switching inference pools at 72% spot preemption risk cut monthly compute overrun by 31% without latency spikes.", "price": "Verified Note", "meta": "INS-204 · 18 bookmarks", "badge": "Cloud FinOps", "types": ["insights"]}, {"name": "Pre-Approved EU AI Act Procurement Clause", "provider": "Captured by Soren Lindqvist · Compliance", "detail": "Use Schedule C-4 wording for transparency disclosures to trim legal review cycles from 19 days to 4.", "price": "Verified Note", "meta": "INS-209 · 24 bookmarks", "badge": "Compliance", "types": ["insights"]}, {"name": "Enterprise Proof-of-Value Sandbox Sizing", "provider": "Captured by Jordan Reyes · Sales Eng", "detail": "Seeding prospect tenants with 12k anonymized rows produces 2.4x faster technical sign-off than blank trials.", "price": "Verified Note", "meta": "INS-214 · 15 bookmarks", "badge": "Sales Eng", "types": ["insights"]}, {"name": "Thursday FinOps Architecture Clinic", "provider": "Hosted by Nadia Koury · 30 min slots", "detail": "Bring quarterly AWS/GCP spend anomalies or Kubernetes reservation trade-offs for live review.", "price": "2 slots left", "meta": "OH-301 · Thursdays 15:00 UTC", "badge": "Cloud FinOps", "types": ["sessions"]}, {"name": "Enterprise Deal Desk & Technical Objection Lab", "provider": "Hosted by Jordan Reyes · 20 min slots", "detail": "Rapid pairing on SSO architecture diagrams, RFP security tables, and custom integration sizing.", "price": "Open Today", "meta": "OH-304 · Daily 17:30 UTC", "badge": "Sales Eng", "types": ["sessions"]}, {"name": "Model Evaluation & Drift Triage Office Hours", "provider": "Hosted by Aravind Patel · 25 min slots", "detail": "Walk through RAG retrieval regressions, embedding drift benchmarks, and latency budgets.", "price": "Open Tomorrow", "meta": "OH-308 · Wednesdays 14:00 UTC", "badge": "ML Ops", "types": ["sessions"]}]};
  const origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!origFetch) return;

  function buildDemoPayload(urlString) {
    const parsed = new URL(urlString, window.location.origin);
    const validTypes = new Set(SITE_DEMO.demo_types.map((t) => t.id));
    const kind = (parsed.searchParams.get("type") || SITE_DEMO.demo_types[0].id).toLowerCase();
    if (!validTypes.has(kind)) {
      return { status: 400, body: { error: "Choose one of the available demo categories." } };
    }
    const rawQuery = SITE_DEMO.demo_preset_only
      ? ""
      : (parsed.searchParams.get("query") || "").trim().slice(0, 120);
    let items = SITE_DEMO.demo_items.filter((item) => item.types.includes(kind));
    if (rawQuery && !SITE_DEMO.demo_preset_only) {
      const needle = rawQuery.toLowerCase();
      items = [...items].sort((a, b) => {
        const aHit = Object.values(a).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        const bHit = Object.values(b).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        return aHit - bHit;
      });
      items = items.map((item) => ({ ...item, name: `${rawQuery} · ${item.name}` }));
    }
    return {
      status: 200,
      body: {
        demo: true,
        type: kind,
        query: rawQuery,
        label: SITE_DEMO.demo_label,
        results: items.slice(0, 3),
      },
    };
  }

  window.fetch = function staticDemoFetch(input, init) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    if (/(^|\/)(api\/demo|api\/search)(\?|$)/.test(urlStr)) {
      const res = buildDemoPayload(urlStr);
      return Promise.resolve(
        new Response(JSON.stringify(res.body), {
          status: res.status,
          headers: { "Content-Type": "application/json" },
        })
      );
    }
    return origFetch(input, init);
  };
})();
