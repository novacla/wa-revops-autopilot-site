function fmtNumber(n, digits = 2) {
  return Number.isFinite(n) ? n.toFixed(digits) : "—";
}

const money = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" });

function calcRoi({ monthlyLeads, currentBookRate, projectedBookRate, avgRevenue, monthlyFee }) {
  const currentBookings = monthlyLeads * currentBookRate;
  const projectedBookings = monthlyLeads * projectedBookRate;
  const incrementalBookings = Math.max(0, projectedBookings - currentBookings);
  const incrementalRevenue = incrementalBookings * avgRevenue;
  const roiMultiple = monthlyFee > 0 ? incrementalRevenue / monthlyFee : 0;

  return {
    currentBookings,
    projectedBookings,
    incrementalBookings,
    incrementalRevenue,
    roiMultiple,
  };
}

function runRoi(form) {
  const monthlyLeads = Number(form.monthlyLeads.value);
  const currentBookRate = Number(form.currentBookRate.value);
  const projectedBookRate = Number(form.projectedBookRate.value);
  const avgRevenue = Number(form.avgRevenue.value);
  const monthlyFee = Number(form.monthlyFee.value);

  const out = calcRoi({ monthlyLeads, currentBookRate, projectedBookRate, avgRevenue, monthlyFee });

  document.getElementById("r_current").textContent = fmtNumber(out.currentBookings);
  document.getElementById("r_projected").textContent = fmtNumber(out.projectedBookings);
  document.getElementById("r_incremental").textContent = fmtNumber(out.incrementalBookings);
  document.getElementById("r_revenue").textContent = money.format(out.incrementalRevenue);
  document.getElementById("r_roi").textContent = `${fmtNumber(out.roiMultiple)}x`;

  const note = document.getElementById("roiNote");
  note.textContent = "ROI multiple is incremental_revenue / monthly_fee (simple pilot estimate).";
}

function demoText() {
  const lines = [];
  lines.push("[1] Inbound WA lead received");
  lines.push("    lead_id=lead-1001 phone=+14155559876");
  lines.push("[2] Qualification in progress");
  lines.push("    answers=service_interest:botox, timeline:this week, budget_band:$700+");
  lines.push("    score=90 band=hot");
  lines.push("[3] Booking prompt sent");
  lines.push("    message='Great — I can offer Tue 11:00 or Wed 16:30. Which works best?'");
  lines.push("[4] Follow-up schedule created");
  lines.push("    cadence_hours=[2,24,72] max_attempts=3");
  lines.push("[5] ROI summary row");
  lines.push(
    "    tenant=radiant-medspa-sf, period=2026-02, leads=42, qualified=24, booked=14, incremental_bookings=6, incremental_revenue=$5100, roi=10.20x",
  );
  return lines.join("\n");
}

async function loadEvents() {
  const table = document.getElementById("eventsTable");
  const tbody = table.querySelector("tbody");

  try {
    const res = await fetch("data/sample-events.ndjson", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const text = await res.text();
    const rows = text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 25)
      .map((line) => JSON.parse(line));

    tbody.innerHTML = "";

    for (const ev of rows) {
      const tr = document.createElement("tr");

      const ts = document.createElement("td");
      ts.textContent = ev.occurredAt || "";

      const event = document.createElement("td");
      event.textContent = ev.eventType || "";

      const lead = document.createElement("td");
      lead.textContent = ev.leadId || "";

      const tenant = document.createElement("td");
      tenant.textContent = ev.tenantId || "";

      const meta = document.createElement("td");
      meta.textContent = ev.meta ? JSON.stringify(ev.meta) : "";

      tr.appendChild(ts);
      tr.appendChild(event);
      tr.appendChild(lead);
      tr.appendChild(tenant);
      tr.appendChild(meta);

      tbody.appendChild(tr);
    }

    if (rows.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 5;
      td.className = "muted";
      td.textContent = "No events found.";
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
  } catch (err) {
    tbody.innerHTML = "";
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "muted";
    td.textContent = `Failed to load sample events: ${String(err)}`;
    tr.appendChild(td);
    tbody.appendChild(tr);
  }
}

function main() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById("roiForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runRoi(form);
  });
  runRoi(form);

  const out = document.getElementById("demoOutput");
  document.getElementById("runDemo").addEventListener("click", () => {
    out.textContent = demoText();
  });
  document.getElementById("clearDemo").addEventListener("click", () => {
    out.textContent = "(click “Run demo”)\n";
  });

  void loadEvents();
}

main();
