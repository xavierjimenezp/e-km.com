(() => {
  "use strict";

  const EXPERTS = [
    {
      id: "nadia",
      initials: "NK",
      name: "Nadia Koury",
      role: "Principal Cloud FinOps Architect",
      domain: "Cloud FinOps",
      location: "Zurich · UTC+1",
      availability: "available",
      statusLabel: "Available Now",
      sla: "Avg reply 18m",
      bio: "Leads commitment planning, Kubernetes right-sizing, and GPU cluster unit-cost modeling across AWS and GCP.",
      playbooks: [
        { title: "Spot-to-On-Demand Inference Cutover Guide", updated: "Verified 3d ago" },
        { title: "Multi-Cloud Savings Plan Portfolio Playbook", updated: "Verified 9d ago" }
      ],
      officeHours: "Thu 15:00 UTC · 2 open 15m slots"
    },
    {
      id: "soren",
      initials: "SL",
      name: "Soren Lindqvist",
      role: "Global Privacy & Compliance Counsel",
      domain: "Compliance",
      location: "Stockholm · UTC+1",
      availability: "office-hours",
      statusLabel: "Office Hours",
      sla: "Avg reply 45m",
      bio: "Advises enterprise deal desks on DPA fallback language, EU AI Act procurement clauses, and subprocessor vetting.",
      playbooks: [
        { title: "Fast-Track Enterprise DPA Redline Matrix", updated: "Verified 2d ago" },
        { title: "ISO 27001 Evidence Mapping for Product Teams", updated: "Verified 12d ago" }
      ],
      officeHours: "Tue & Thu 13:30 UTC · 3 open slots"
    },
    {
      id: "meiling",
      initials: "MT",
      name: "Mei-Ling Tan",
      role: "Director of Supply Chain Resilience",
      domain: "Supply Chain",
      location: "Singapore · UTC+8",
      availability: "available",
      statusLabel: "Available Now",
      sla: "Avg reply 22m",
      bio: "Designs dual-sourcing contingencies, APAC customs routing buffers, and tier-2 vendor risk scorecards.",
      playbooks: [
        { title: "Port Congestion Rerouting & Buffer Formula", updated: "Verified 5d ago" },
        { title: "Quarterly Tier-2 Component Continuity Audit", updated: "Verified 11d ago" }
      ],
      officeHours: "Wed 08:00 UTC · 1 open slot"
    },
    {
      id: "aravind",
      initials: "AP",
      name: "Aravind Patel",
      role: "Staff ML Ops Engineer",
      domain: "ML Ops",
      location: "Toronto · UTC-5",
      availability: "office-hours",
      statusLabel: "Office Hours",
      sla: "Avg reply 35m",
      bio: "Owns hybrid retrieval evaluation harnesses, embedding refresh pipelines, and production LLM latency guardrails.",
      playbooks: [
        { title: "RAG Retrieval Regression Benchmark Suite", updated: "Verified 1d ago" },
        { title: "Zero-Downtime Vector Index Re-Embedding", updated: "Verified 7d ago" }
      ],
      officeHours: "Wed 14:00 UTC · 2 open slots"
    },
    {
      id: "jordan",
      initials: "JR",
      name: "Jordan Reyes",
      role: "Enterprise Sales Engineering Lead",
      domain: "Sales Eng",
      location: "Austin · UTC-6",
      availability: "available",
      statusLabel: "Available Now",
      sla: "Avg reply 14m",
      bio: "Pairs with account teams on security questionnaires, sandbox seeding, and complex SSO/SCIM proof-of-values.",
      playbooks: [
        { title: "14-Day Enterprise POV Sandbox Sizing Blueprint", updated: "Verified 4d ago" },
        { title: "Executive Security Architecture Slide Kit", updated: "Verified 6d ago" }
      ],
      officeHours: "Daily 17:30 UTC · Drop-in open"
    },
    {
      id: "claire",
      initials: "CB",
      name: "Claire Beaumont",
      role: "Senior Data Governance Lead",
      domain: "Compliance",
      location: "Lyon · UTC+1",
      availability: "focus",
      statusLabel: "In Deep Work",
      sla: "Replies after 16:00",
      bio: "Oversees data residency partitioning, retention automation, and lineage tagging across analytical warehouses.",
      playbooks: [
        { title: "EU/US Tenant Isolation Verification Checklist", updated: "Verified 8d ago" },
        { title: "Automated PII Redaction Pipeline Spec", updated: "Verified 10d ago" }
      ],
      officeHours: "Fri 11:00 UTC · 4 open slots"
    }
  ];

  const INSIGHTS = [
    {
      id: "ins-1",
      title: "Switch GPU inference to on-demand at 72% spot preemption risk",
      tag: "Cloud FinOps",
      body: "Telemetry across Q3 workloads showed preemptions spike sharply above 72%. Automated fallback kept P99 latency flat while trimming monthly spend 31%.",
      author: "Nadia Koury",
      timestamp: "Today · 09:42",
      endorsements: 19,
      endorsed: false,
      fresh: false
    },
    {
      id: "ins-2",
      title: "Pre-approved Schedule C-4 clause trims EU AI Act reviews to 4 days",
      tag: "Compliance",
      body: "Attaching our plain-English model transparency annex upfront eliminates three rounds of outside-counsel redlines during enterprise renewals.",
      author: "Soren Lindqvist",
      timestamp: "Yesterday · 16:15",
      endorsements: 24,
      endorsed: false,
      fresh: false
    },
    {
      id: "ins-3",
      title: "Seed prospect sandboxes with 12k realistic records before kickoff",
      tag: "Sales Eng",
      body: "Blank demo tenants stall technical evaluators. Pre-seeding anonymized industry data boosted 14-day POV conversion by 2.4x.",
      author: "Jordan Reyes",
      timestamp: "2 days ago",
      endorsements: 15,
      endorsed: false,
      fresh: false
    },
    {
      id: "ins-4",
      title: "Re-rank top-25 BM25 hits before semantic scoring on short queries",
      tag: "ML Ops",
      body: "Exact part numbers and policy codes fail pure dense search. Lexical pre-filtering recovered 18% recall on internal SOP queries.",
      author: "Aravind Patel",
      timestamp: "3 days ago",
      endorsements: 21,
      endorsed: false,
      fresh: false
    }
  ];

  const state = {
    domain: "All",
    availability: "all",
    selectedExpertId: EXPERTS[0].id,
    bookedExperts: new Set()
  };

  const els = {
    expertList: document.getElementById("ekm-expert-list"),
    expertDetail: document.getElementById("ekm-expert-detail"),
    expertCount: document.getElementById("ekm-expert-count"),
    insightFeed: document.getElementById("ekm-insight-feed"),
    insightCount: document.getElementById("ekm-insight-count"),
    form: document.getElementById("ekm-insight-form"),
    titleInput: document.getElementById("ekm-insight-title"),
    tagInput: document.getElementById("ekm-insight-tag"),
    bodyInput: document.getElementById("ekm-insight-body"),
    authorInput: document.getElementById("ekm-insight-author"),
    formError: document.getElementById("ekm-form-error"),
    toast: document.getElementById("ekm-toast"),
    menuBtn: document.querySelector(".ekm-menu-btn"),
    nav: document.getElementById("ekm-nav")
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
  }

  function setupMenu() {
    if (!els.menuBtn || !els.nav) return;
    els.menuBtn.addEventListener("click", () => {
      const open = els.nav.classList.toggle("is-open");
      els.menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  function getFilteredExperts() {
    return EXPERTS.filter((expert) => {
      const domainMatch = state.domain === "All" || expert.domain === state.domain;
      const availMatch =
        state.availability === "all" ||
        (state.availability === "available" && expert.availability === "available") ||
        (state.availability === "office-hours" &&
          (expert.availability === "office-hours" || expert.availability === "available"));
      return domainMatch && availMatch;
    });
  }

  function statusBadgeClass(avail) {
    if (avail === "available") return "ekm-status-badge ekm-status-badge--live";
    if (avail === "office-hours") return "ekm-status-badge ekm-status-badge--hours";
    return "ekm-status-badge ekm-status-badge--focus";
  }

  function renderExpertDetail(expert) {
    if (!els.expertDetail) return;
    els.expertDetail.textContent = "";

    if (!expert) {
      const msg = document.createElement("p");
      msg.className = "ekm-detail-bio";
      msg.textContent = "No experts match the current filter. Select 'All' to view the full specialist graph.";
      els.expertDetail.appendChild(msg);
      return;
    }

    const head = document.createElement("div");
    head.className = "ekm-detail-head";
    const info = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = `${expert.name} · ${expert.role}`;
    const meta = document.createElement("div");
    meta.className = "ekm-detail-meta";
    meta.textContent = `${expert.domain} · ${expert.location} · ${expert.sla}`;
    info.append(h4, meta);

    const pill = document.createElement("span");
    pill.className = statusBadgeClass(expert.availability);
    pill.textContent = expert.statusLabel;
    head.append(info, pill);

    const bio = document.createElement("p");
    bio.className = "ekm-detail-bio";
    bio.textContent = expert.bio;

    const sub = document.createElement("div");
    sub.className = "ekm-detail-subhead";
    sub.textContent = "Verified Playbooks Owned";

    const ul = document.createElement("ul");
    ul.className = "ekm-playbook-list";
    expert.playbooks.forEach((pb) => {
      const li = document.createElement("li");
      li.append(document.createTextNode(pb.title));
      const span = document.createElement("span");
      span.textContent = pb.updated;
      li.appendChild(span);
      ul.appendChild(li);
    });

    const hours = document.createElement("div");
    hours.className = "ekm-office-hours";
    const time = document.createElement("span");
    time.className = "ekm-office-hours__time";
    time.textContent = `Office Hours: ${expert.officeHours}`;

    const booked = state.bookedExperts.has(expert.id);
    const bookBtn = document.createElement("button");
    bookBtn.type = "button";
    bookBtn.className = `ekm-book-btn${booked ? " is-booked" : ""}`;
    bookBtn.textContent = booked ? "Slot Reserved ✓" : "Reserve 15m Slot";
    bookBtn.addEventListener("click", () => {
      if (state.bookedExperts.has(expert.id)) {
        state.bookedExperts.delete(expert.id);
        showToast(`Released office-hours hold with ${expert.name}`);
      } else {
        state.bookedExperts.add(expert.id);
        showToast(`Reserved simulated 15m slot with ${expert.name}`);
      }
      renderExperts();
    });

    hours.append(time, bookBtn);
    els.expertDetail.append(head, bio, sub, ul, hours);
  }

  function renderExperts() {
    if (!els.expertList) return;
    const filtered = getFilteredExperts();

    if (els.expertCount) {
      els.expertCount.textContent = `${filtered.length} of ${EXPERTS.length} SMEs`;
    }

    els.expertList.textContent = "";

    if (filtered.length === 0) {
      renderExpertDetail(null);
      return;
    }

    if (!filtered.some((e) => e.id === state.selectedExpertId)) {
      state.selectedExpertId = filtered[0].id;
    }

    filtered.forEach((expert) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `ekm-expert-card${expert.id === state.selectedExpertId ? " is-selected" : ""}`;
      card.setAttribute("role", "option");
      card.setAttribute("aria-selected", String(expert.id === state.selectedExpertId));

      const top = document.createElement("div");
      top.className = "ekm-expert-card__top";
      const avatar = document.createElement("span");
      avatar.className = "ekm-avatar";
      avatar.textContent = expert.initials;
      const badge = document.createElement("span");
      badge.className = statusBadgeClass(expert.availability);
      badge.textContent = expert.statusLabel;
      top.append(avatar, badge);

      const name = document.createElement("div");
      name.className = "ekm-expert-card__name";
      name.textContent = expert.name;

      const role = document.createElement("div");
      role.className = "ekm-expert-card__role";
      role.textContent = expert.role;

      const foot = document.createElement("div");
      foot.className = "ekm-expert-card__foot";
      const tag = document.createElement("span");
      tag.textContent = expert.domain;
      const sla = document.createElement("span");
      sla.textContent = expert.sla;
      foot.append(tag, sla);

      card.append(top, name, role, foot);
      card.addEventListener("click", () => {
        state.selectedExpertId = expert.id;
        renderExperts();
      });
      els.expertList.appendChild(card);
    });

    const active = filtered.find((e) => e.id === state.selectedExpertId) || filtered[0];
    renderExpertDetail(active);
  }

  function renderInsights() {
    if (!els.insightFeed) return;
    if (els.insightCount) {
      els.insightCount.textContent = `${INSIGHTS.length} verified notes`;
    }

    els.insightFeed.textContent = "";
    INSIGHTS.forEach((item) => {
      const card = document.createElement("article");
      card.className = `ekm-insight-card${item.fresh ? " is-fresh" : ""}`;

      const top = document.createElement("div");
      top.className = "ekm-insight-card__top";
      const pill = document.createElement("span");
      pill.className = item.fresh ? "ekm-pill ekm-pill--coral" : "ekm-pill ekm-pill--teal";
      pill.textContent = item.tag;
      const time = document.createElement("span");
      time.className = "ekm-insight-time";
      time.textContent = item.timestamp;
      top.append(pill, time);

      const h4 = document.createElement("h4");
      h4.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.body;

      const foot = document.createElement("div");
      foot.className = "ekm-insight-card__foot";
      const author = document.createElement("span");
      author.textContent = `Captured by ${item.author}`;

      const endorseBtn = document.createElement("button");
      endorseBtn.type = "button";
      endorseBtn.className = `ekm-endorse-btn${item.endorsed ? " is-endorsed" : ""}`;
      endorseBtn.textContent = item.endorsed
        ? `Endorsed (${item.endorsements})`
        : `Endorse (${item.endorsements})`;
      endorseBtn.addEventListener("click", () => {
        item.endorsed = !item.endorsed;
        item.endorsements += item.endorsed ? 1 : -1;
        renderInsights();
      });

      foot.append(author, endorseBtn);
      card.append(top, h4, p, foot);
      els.insightFeed.appendChild(card);
    });
  }

  function setupStudio() {
    setupMenu();
    if (!els.expertList) return;

    document.querySelectorAll("[data-ekm-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.domain = btn.getAttribute("data-ekm-domain") || "All";
        document.querySelectorAll("[data-ekm-domain]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderExperts();
      });
    });

    document.querySelectorAll("[data-ekm-avail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.availability = btn.getAttribute("data-ekm-avail") || "all";
        document.querySelectorAll("[data-ekm-avail]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderExperts();
      });
    });

    if (els.form) {
      els.form.addEventListener("submit", (event) => {
        event.preventDefault();
        const title = (els.titleInput?.value || "").trim();
        const body = (els.bodyInput?.value || "").trim();
        const tag = els.tagInput?.value || "Cloud FinOps";
        const author = (els.authorInput?.value || "").trim() || "Studio Guest";

        if (title.length < 4 || body.length < 10) {
          if (els.formError) {
            els.formError.textContent = "Please enter a headline (4+ chars) and a concise operational takeaway (10+ chars).";
            els.formError.hidden = false;
          }
          return;
        }

        if (els.formError) els.formError.hidden = true;

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");

        INSIGHTS.unshift({
          id: `ins-${Date.now()}`,
          title,
          tag,
          body,
          author,
          timestamp: `Just now · ${hh}:${mm}`,
          endorsements: 1,
          endorsed: true,
          fresh: true
        });

        if (els.titleInput) els.titleInput.value = "";
        if (els.bodyInput) els.bodyInput.value = "";
        showToast("Captured new insight into the verified feed");
        renderInsights();
      });
    }

    renderExperts();
    renderInsights();
  }

  setupStudio();
})();
