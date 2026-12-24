import BookButton from '@/components/book-button';
import DemoTabs from '@/components/demo-tabs';
import DemoVideo from '@/components/demo-video';
import HeroArc from '@/components/hero-arc';
import Icon from '@/components/icon';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { FAQ, FIT, FLAGSHIP, MID_DEMOS, MORE_DEMOS, PROMISES, SAMPLE_MAP } from '@/lib/content';
import { site } from '@/lib/site';

const QUOTE = 'I map the workflow, write the code and stay on it myself.';
const GUARDS = ['Human approval', 'Read-only first', 'Full action log', 'Instant off switch'];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero dark" aria-labelledby="h-hero">
          <div className="wrap">
            <h1 id="h-hero">AI agents where they help. <span>Nothing where they <em>don’t.</em></span></h1>
            <p className="lead">
              Your team’s work is scattered across inboxes, chats, spreadsheets and your ERP. I build the systems that
              connect it and take over the repetitive parts.
            </p>
            <div className="btns">
              <BookButton className="btn btn-primary">Book a sprint call</BookButton>
              <a className="btn btn-ghost" href="#demos">See the demos</a>
            </div>
          </div>
          <HeroArc />
        </section>

        <section className="demos dark" id="demos" aria-labelledby="h-demos">
          <div className="wrap">
            <h2 className="sr" id="h-demos">Demos</h2>
            <div className="shows">
              <article className="card card-lead">
                <div>
                  <DemoVideo demo={FLAGSHIP} auto />
                  <p className="win-cap"><span>Demo 01, made-up customer</span><span>1 minute, no sound</span></p>
                </div>
                <div>
                  <p className="card-tag">01 Flagship walkthrough</p>
                  <h3>{FLAGSHIP.title}</h3>
                  <p>{FLAGSHIP.text}</p>
                  <dl>
                    <div><dt>Fix used:</dt><dd>{FLAGSHIP.fix}</dd></div>
                    <div><dt>Human step:</dt><dd>{FLAGSHIP.human}</dd></div>
                  </dl>
                </div>
              </article>
              {MID_DEMOS.map((d, i) => (
                <article className={`card card-${d.id}`} key={d.id}>
                  <DemoVideo demo={d} />
                  <h3>0{i + 2} {d.title}</h3>
                  <p>{d.text}</p>
                </article>
              ))}
            </div>
            <DemoTabs
              tabs={MORE_DEMOS.map((d, i) => ({
                id: d.id,
                label: `0${i + 4} ${d.tab}`,
                panel: <div className="tab-panel"><DemoVideo demo={d} /><div><h3>{d.title}</h3><p>{d.text}</p></div></div>,
              }))}
            />
          </div>
        </section>

        <section className="band linen" aria-labelledby="h-fit">
          <div className="wrap fit">
            <div>
              <h2 id="h-fit">Built for teams tired of <em>manual handoffs.</em></h2>
              <p className="sub">Not a fit if you want a slide deck, a chatbot template or AI hype.</p>
            </div>
            <ol className="fit-list">{FIT.map((f) => <li key={f}><p>{f}</p></li>)}</ol>
          </div>
        </section>

        <section className="band dark" id="how" aria-labelledby="h-how">
          <div className="wrap">
            <div className="intro">
              <h2 id="h-how">One workflow, working in <em>ten business days.</em></h2>
              <p className="sub">You can stop after any step and keep the work done so far.</p>
            </div>
            <ol className="line">
              <li>
                <div className="line-head"><h3>Sprint call</h3><p>Free, 20–30 minutes online</p></div>
                <i aria-hidden="true" />
                <div className="line-body">
                  <p>You share your screen and walk me through one messy workflow.</p>
                  <p><b>You keep</b> a one-page map with a verdict on every step.</p>
                </div>
              </li>
              <li>
                <div className="line-head"><h3>Immerse</h3><p>Day 1, fixed scope and price</p></div>
                <i aria-hidden="true" />
                <div className="line-body">
                  <p>I go through real examples with the person who does the job.</p>
                  <p><b>You get</b> a one-sentence brief, and what counts as a pass.</p>
                </div>
              </li>
              <li>
                <div className="line-head"><h3>Build</h3><p>To Day 10</p></div>
                <i aria-hidden="true" />
                <ol className="ticks-row">
                  <li><b>Day 5</b><p>A working prototype on your data. You decide: stop or go.</p></li>
                  <li><b>Day 10</b><p>The finished build in your tools, an action log and a short runbook.</p></li>
                </ol>
              </li>
              <li>
                <div className="line-head"><h3>Run</h3><p>Monthly, or a full handover</p></div>
                <i aria-hidden="true" />
                <div className="line-body">
                  <p>Keep me on to watch the runs and ship the next workflow.</p>
                  <p><b>Or take it over</b> with documentation and training.</p>
                </div>
              </li>
            </ol>

            <div className="sample">
              <div>
                <h3>What the call gives you</h3>
                <p>A sample map for the RFQ workflow above. Only one of its five steps needs AI.</p>
              </div>
              <table className="map-table">
                <thead><tr><th scope="col">Step today</th><th scope="col">Verdict</th><th scope="col">After the sprint</th></tr></thead>
                <tbody>
                  {SAMPLE_MAP.map((r) => (
                    <tr key={r.step}>
                      <th scope="row">{r.step}</th>
                      <td><span className={`verdict v-${r.verdict.split(' ')[0].toLowerCase()}`}>{r.verdict}</span></td>
                      <td>{r.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="band wine" id="guardrails" aria-labelledby="h-guard">
          <div className="wrap">
            <div className="intro">
              <h2 id="h-guard">Control stays <em>with your team</em> from day one.</h2>
              <ul className="guards">{GUARDS.map((g) => <li key={g}><Icon name="check" size={18} />{g}</li>)}</ul>
            </div>
            <div className="promises">
              {PROMISES.map((p) => <div key={p.icon}><Icon name={p.icon} size={30} /><h3>{p.title}</h3><p>{p.text}</p></div>)}
            </div>
            <p className="privacy-line">Your files stay within your project and are never used to train AI models.</p>
          </div>
        </section>

        <section className="band linen" id="engineer" aria-labelledby="h-eng">
          <div className="wrap eng">
            {site.photo ? (
              <figure className="eng-figure">
                <img src={site.photo} alt="Dhrumin Upadhyay" width={960} height={1200} loading="lazy" />
                <blockquote>{QUOTE}</blockquote>
              </figure>
            ) : (
              <blockquote className="eng-quote">{QUOTE}</blockquote>
            )}
            <div className="eng-copy">
              <h2 id="h-eng">Dhrumin Upadhyay</h2>
              <p className="role">Founder and forward deployed engineer</p>
              <p>
                I&apos;m a software and AI engineer. I look for the plain fix first, because a small script that works
                every time beats an agent that works most of the time. AI goes in where a step needs reading or judgement.
              </p>
              <p>You talk to the person who builds it. There are no account managers and no junior handoffs.</p>
              <p>
                The demos above use sample data so you can see how I think before we talk. In a real sprint, you judge a
                working prototype on your own data by Day 5.
              </p>
              <ul className="links">
                {site.linkedin && <li><a href={site.linkedin}>LinkedIn</a></li>}
                <li><a href={site.x}>X</a></li>
                <li><a href={site.github}>GitHub</a></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="band linen band-join" id="faq" aria-labelledby="h-faq">
          <div className="wrap faq">
            <h2 id="h-faq">Questions <em>buyers ask</em></h2>
            <div>
              {FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </div>
        </section>

        <section className="band dark finale" aria-labelledby="h-book">
          <div className="wrap">
            <div className="close" id="book">
              <div>
                <h2 id="h-book">Show me the workflow your team <em>dreads.</em></h2>
                <p className="sub">
                  A free 20–30 minute call. You leave knowing what to automate, what to connect and what to leave
                  alone, whether we work together or not.
                </p>
                <div className="btns"><BookButton className="btn btn-primary">Book a sprint call</BookButton></div>
                <p className="alt">Prefer email? <a className="mail" href={`mailto:${site.email}`}>{site.email}</a></p>
              </div>
              <div>
                <h3>What happens on the call</h3>
                <ul className="ticks">
                  <li><Icon name="check" size={20} />You share your screen and run one repetitive workflow.</li>
                  <li><Icon name="check" size={20} />We mark each step: rule, connect, AI or leave alone.</li>
                  <li><Icon name="check" size={20} />You get an honest go or no-go, and the next step.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
