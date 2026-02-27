# One-day pilot plan (same MVP scope)

**Goal (by end of day):** a sales-ready pilot that can be shown + sold, with a deterministic demo and a live landing page.

## Scope (kept the same)
- Lead capture + identity/dedupe
- Qualification engine
- Booking handoff
- Recovery automation
- Owner visibility (weekly summary + attribution events)
- Reliability requirements (idempotency, retry-safe, no false-success)

## Day plan (timeboxed)

### Hour 0–1: Preflight + guardrails
- Pick initial vertical: **med spa**
- Lock offer (setup + monthly + guarantee)
- Confirm non-goals + boundaries (no medical advice automation; human escalation)

### Hour 1–4: MVP demo assets (deterministic)
- Tenant config schema + sample tenant
- Attribution event schema + deterministic event logger
- Runnable demo flow (lead → qualify → booking prompt → follow-up cadence → ROI row)
- Validation script (asset sanity checks)

### Hour 4–6: Go-to-market surface (live)
- Build static landing page:
  - value prop + how-it-works
  - interactive ROI calculator
  - demo + sample attribution events
  - design-partner offer + fit checklist
- Publish via GitHub Pages (public URL)

### Hour 6–8: Outbound readiness
- Outreach scripts (DM + email)
- Qualification checklist
- Initial target list (med spas by metro) for founder-led outreach

### Hour 8–9: QA + launch checklist
- Verify site loads + calculator works
- Verify demo output + sample events render
- Push final links + “copy/paste” outbound scripts

## What still needs human input (to go fully live with real WA routing)
- A WhatsApp business number + chosen integration path (Cloud API/Twilio/etc)
- Business hours + escalation rules per tenant
- Any payments/legal (if taking money immediately)
