import { WaitlistForm } from "@/components/waitlist-form";

const workflow = [
  ["01", "Signal agent", "Investigating signal", "Tracing the deploy, logs, and blast radius."],
  ["02", "Systems agent", "Mapping dependencies", "Finding the service path that changed."],
  ["03", "Fix agent", "Validating safe remediation", "Testing a contained rollback and patch."],
] as const;

const principles = [
  ["01", "Investigate", "Pull a clear story from the noise across your production stack."],
  ["02", "Remediate", "Apply contained, reversible fixes while the incident is still small."],
  ["03", "Escalate", "Page the right human only when high-stakes judgment is required."],
] as const;

export default function Home() {
  return (
    <main className="site-shell">
      <div aria-hidden="true" className="grid-lines" />
      <header className="site-header">
        <a className="wordmark" href="#top">
          <span>ON CALL</span><span>/ ENGINEER</span>
        </a>
        <p>Multi-agent incident response</p>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" /> Agent-backed incident response</p>
          <h1>When prod breaks,<br /> <em>send in the agents first.</em></h1>
          <p className="hero-description">
            On Call Engineer investigates, resolves, and escalates production incidents
            before a human on-call engineer is paged.
          </p>
          <WaitlistForm />
        </div>

        <aside aria-label="Example agent triage workflow" className="triage-card">
          <div className="triage-card-header"><p>Live triage / 04:26 UTC</p><span>Active</span></div>
          <div className="incident-summary">
            <p>Incident detected</p>
            <h2>Checkout API is returning 5xx errors.</h2>
            <span>Confidence 92% · blast radius contained</span>
          </div>
          <ol className="workflow-list">
            {workflow.map(([id, agent, phase, detail]) => (
              <li key={id}>
                <span className="step-id">{id}</span>
                <div><p>{agent}</p><strong>{phase}</strong><span>{detail}</span></div>
              </li>
            ))}
          </ol>
          <div className="escalation-note">
            <span>Human escalation threshold</span>
            <p>Escalate only when approval, product judgment, or a high-risk change is needed.</p>
          </div>
        </aside>
      </section>

      <section aria-label="How On Call Engineer helps" className="principles">
        {principles.map(([number, title, description]) => (
          <article key={number}>
            <span>{number}</span><h2>{title}</h2><p>{description}</p>
          </article>
        ))}
      </section>

      <footer>
        <p>Built for the teams that keep production moving.</p>
        <a href="#top">Request early access <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
