import AuditForm from '@/components/audit-form';
import HeroTrace from '@/components/hero-trace';
import SectionNav from '@/components/section-nav';
import { AGENTS, CHIPS, EXAMPLE, FACTS, NAV, PROMISES, STAGES, usesAria } from '@/lib/content';
import { site } from '@/lib/site';

/* The four "uses" squares: process, script, connect, agent (the last one is red). */
function UsesSquares({ on }: { on: readonly boolean[] }) {
  return (
    <>
      {on.map((v, k) => (
        <i key={k} className={v ? (k === 3 ? 'on a' : 'on') : undefined} />
      ))}
    </>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="site-head">
        <div className="sheet hgrid">
          <a className="h-brand" href="#main" aria-label="Ravion Lab home">
            <span>ravion<em>.lab</em></span>
          </a>
          <span className="h-gap" aria-hidden="true" />
          <SectionNav />
          <div className="h-cta"><a className="btn btn-solid" href="#book">Book a free audit →</a></div>
        </div>
      </header>

      <main id="main" className="sheet">
        {/* ===================== HERO ===================== */}
        <section className="row hero" aria-labelledby="h1">
          <div className="box copy">
            <p className="label">Ravion Lab · Applied AI for operations</p>
            <h1 id="h1">AI agents where they help. <span className="g">Nothing where they don&apos;t.</span></h1>
            <p className="lead">
              We clear busywork out of growing teams. An engineer joins you online, follows how work moves between your
              tools, and fixes each step the simplest way that works: a clearer process, a small script, two tools
              connected, or an AI agent, with a person approving what matters.
            </p>
            <div className="ctas">
              <a className="btn btn-solid" href="#book">Book a free audit →</a>
              <a className="btn" href="#method">See the method</a>
            </div>
          </div>
          <HeroTrace />
        </section>
        <ul className="row facts" aria-label="At a glance">
          {FACTS.map((f) => (
            <li className="box" key={f}><i className="sq" />{f}</li>
          ))}
        </ul>

        {/* ===================== 01 METHOD ===================== */}
        <section className="row split" id="method" aria-labelledby="h-method">
          <div className="box head">
            <div className="head-in reveal">
              <span className="n">01</span>
              <h2 id="h-method">The method</h2>
              <p>Four stages. Each one ends with something you keep and a clear point to decide what comes next.</p>
            </div>
          </div>
          <div className="box flush body">
            <ol className="stages">
              {STAGES.map((s) => (
                <li className="stage" key={s.name}>
                  <div>
                    <h3>{s.name}</h3>
                    <p className="s-when label">{s.when}{s.free && <> · <b>Free</b></>}</p>
                  </div>
                  <div>
                    <p className="s-text">{s.text}</p>
                    <p className="s-keep"><span>You keep</span>{s.keep}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===================== 02 AGENTS ===================== */}
        <section id="agents" aria-labelledby="h-agents">
          <div className="row split">
            <div className="box head">
              <div className="head-in reveal">
                <span className="n">02</span>
                <h2 id="h-agents">Agents, by example</h2>
                <p>
                  Examples of what we build and the tools each one works in. Which ones you need depends on what your
                  audit finds. Most use less AI than you&apos;d expect.
                </p>
              </div>
            </div>
            <div className="box flush body">
              <p className="legend label">
                <span className="uses" aria-hidden="true"><UsesSquares on={[true, true, true, true]} /></span>
                Process · Script · Connect · Agent
              </p>
              <div>
                <table className="reg">
                  <caption className="sr">Example agents and automations, with the tools they work in and what each build uses</caption>
                  <colgroup><col className="c-w" /><col className="c-f" /><col className="c-s" /><col className="c-u" /></colgroup>
                  <thead>
                    <tr><th scope="col">Build</th><th scope="col">What it does</th><th scope="col">Works in</th><th scope="col">Uses</th></tr>
                  </thead>
                  <tbody>
                    {AGENTS.map((a) => (
                      <tr key={a.name}>
                        <td className="w">{a.name}</td>
                        <td className="f">{a.does}</td>
                        <td className="s">{a.tools}</td>
                        <td className="u">
                          <span className="uses" role="img" aria-label={usesAria(a.usesLabel)}><UsesSquares on={a.uses} /></span>
                          <span className="u-txt">{a.usesLabel}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="row split ex-head">
            <div className="box">
              <p className="label red">Example</p>
              <h3 className="ex-title reveal">One problem, through all four stages.</h3>
            </div>
            <div className="box">
              <p className="ex-intro">
                A customer says yes, then waits days for anything to happen. Here is how the method handles it. The
                company is made up. The problem is common.
              </p>
              <p className="label ex-co">A growing company · New customer onboarding · Onboarding agent</p>
            </div>
          </div>
          <div className="row ex-grid">
            {EXAMPLE.map((e) => (
              <div className="box ex-card" key={e.n}>
                <p className="label"><span>{e.n}</span>{e.stage}</p>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 03 GUARDRAILS ===================== */}
        <section className="row split" id="guardrails" aria-labelledby="h-guard">
          <div className="box head">
            <div className="head-in reveal">
              <span className="n">03</span>
              <h2 id="h-guard">Guardrails</h2>
              <p>Your systems, your data, your rules. Control stays with your team from the first day.</p>
            </div>
          </div>
          <div className="box flush body">
            <div className="guard-row">
              <ul className="chips">
                {CHIPS.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <a className="btn" href="#contact">Ask about access →</a>
            </div>
            <ul className="promises">
              {PROMISES.map((p) => (
                <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================== 04 ENGINEER ===================== */}
        <section className="row split" id="engineer" aria-labelledby="h-eng">
          <div className="box head">
            <div className="head-in reveal">
              <span className="n">04</span>
              <h2 id="h-eng">The engineer</h2>
              <p>One engineer, end to end: from the first trace to the monthly run.</p>
            </div>
          </div>
          <div className="box flush body">
            <div className="person">
              <div className="avatar"><span aria-hidden="true">FDE</span></div>
              <div className="p-txt">
                <h3>An engineer who follows your work, then works inside it.</h3>
                <p className="role label">Forward deployed engineer</p>
                <p>
                  Forward deployed means the engineer works inside your team, not from a slide deck. One engineer works
                  alongside your team online, follows how the work actually moves, and builds the agents and automations
                  inside the tools you already use. The same person traces it, builds it and stays on it. No account
                  managers, no handoffs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== CLOSING ===================== */}
        <section className="row cta" id="contact" aria-labelledby="h-cta">
          <div className="box">
            <h2 id="h-cta">Show us the work your team dreads.</h2>
            <p className="sub">
              One online session, free. We&apos;ll show you which steps an agent should run, which need a simple fix,
              and which to leave alone.
            </p>
            <p className="alt">
              Prefer email? <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <div className="box" id="book"><AuditForm /></div>
        </section>
        <div className="row">
          <p className="box term" aria-label="ravion at lab: trace workflow yours">
            ravion@lab:~$ <b>trace --workflow yours</b> <span className="cursor" aria-hidden="true" />
          </p>
        </div>
      </main>

      <footer className="sheet">
        <div className="row foot label">
          <p className="box">Ravion Lab · Applied AI, forward deployed</p>
          <nav className="box" aria-label="Footer">
            {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <a href={`mailto:${site.email}`}>Email</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
