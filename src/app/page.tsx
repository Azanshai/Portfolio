import Script from "next/script";
import type { CSSProperties } from "react";
import { site } from "@/content";

const vars = (o: Record<string, string>) => o as CSSProperties;

export default function Home() {
  const { education: edu } = site;
  // The 3D engine (public/engine.js) reads this JSON to build projects, stack, terminal, etc.
  const data = JSON.stringify(site).replace(/</g, "\\u003c");

  return (
    <>
      <script id="portfolio-data" type="application/json" dangerouslySetInnerHTML={{ __html: data }} />

      <div id="loader">
        <div className="in">
          <div className="orb" />
          <pre className="boot" id="boot">
            <span className="pr">❯</span> npm run dev
          </pre>
        </div>
      </div>
      <div id="bar" />
      <div id="cur" />
      <div id="ring" />
      <canvas id="gl" aria-hidden="true" />
      <div id="gutter" aria-hidden="true" />
      <div id="curline" aria-hidden="true" />
      <div id="minimap" aria-label="Page minimap" role="navigation">
        <div className="vp" id="mmvp" />
      </div>

      <nav>
        <a className="logo" href="#top">
          <i>&lt;</i>
          {site.brand.split(".")[0]}
          <b>.</b>
          {site.brand.split(".")[1] ?? "dev"}
          <i> /&gt;</i>
        </a>
        <div className="navr">
          <ul id="menu">
            <li><a href="#about" style={vars({ "--fc": "#79c2ff" })}><i>ts</i> about</a></li>
            <li><a href="#education" style={vars({ "--fc": "#c792ea" })}><i>edu</i> education</a></li>
            <li><a href="#experience" style={vars({ "--fc": "#ff8a65" })}><i>log</i> experience</a></li>
            <li><a href="#work" style={vars({ "--fc": "#ff5a36" })}><i>tsx</i> work</a></li>
            <li><a href="#process" style={vars({ "--fc": "#ffc857" })}><i>git</i> process</a></li>
            <li><a href="#contact" style={vars({ "--fc": "#5fd3a5" })}><i>{"{}"}</i> contact</a></li>
          </ul>
          <button className="tbtn" id="palBtn" aria-label="Command palette" title="Command palette (Ctrl K)">⌘K</button>
          <button className="tbtn snd" id="sndBtn" aria-pressed="false" aria-label="Sound" title="Sound">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
              <path className="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
            </svg>
          </button>
          <button className="tbtn" id="termBtn" aria-label="Open terminal" title="Terminal (press `)">&gt;_</button>
        </div>
      </nav>

      <div className="status" role="contentinfo" aria-label="Status bar">
        <div>
          <span className="it br">⎇ main</span>
          <span className="it av">Available for work</span>
          <span className="it hide mid">⚡ React · Next.js · Node.js · MongoDB</span>
        </div>
        <div>
          <span className="it mid" id="stLn">Ln 1, Col 1</span>
          <span className="it hide mid">UTF-8</span>
          <span className="it hide" id="stClock">PKT</span>
          <button className="it" id="hud" aria-expanded="false" aria-controls="achPanel">
            ◆ <b id="hudN">0</b>/8 secrets
          </button>
        </div>
      </div>

      <div id="pal" className="pal" hidden>
        <div className="pbox" role="dialog" aria-modal="true" aria-label="Command palette">
          <input id="p-in" placeholder="Type a command or search…" autoComplete="off" spellCheck={false} aria-label="Search commands" />
          <ul className="plist" id="p-list" role="listbox" />
        </div>
      </div>
      <div id="achPanel" className="achp glass" hidden>
        <h3>Secrets found</h3>
        <ul id="achList" />
      </div>
      <div id="toasts" aria-live="polite" />

      <div id="case" className="modal" hidden>
        <div className="mbox glass" role="dialog" aria-modal="true" aria-labelledby="c-title">
          <button className="x" id="c-close" aria-label="Close">×</button>
          <div className="mimg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id="c-img" alt="" />
            <p className="note" style={{ color: "var(--mute)", fontSize: 13, margin: "10px 0 0" }}>
              Illustrative mockup. Swap in a real screenshot of the app.
            </p>
          </div>
          <div className="mtxt proj" id="c-box">
            <span className="kicker" id="c-kind" />
            <h2 id="c-title" />
            <p id="c-text" style={{ color: "#d4d0c8" }} />
            <ul id="c-pts" />
            <div className="chips" id="c-stack" />
            <div className="btns" style={{ marginTop: 22 }}>
              <a className="btn main" href="#contact" id="c-hire">Build something like this</a>
            </div>
          </div>
        </div>
      </div>

      <div id="term" className="modal" hidden>
        <div className="tbox" role="dialog" aria-modal="true" aria-label="Terminal">
          <div className="tbar">
            <i /><i /><i />
            <span>{site.slug}@portfolio: ~</span>
            <button className="x" id="t-close" aria-label="Close terminal">×</button>
          </div>
          <div id="t-out" className="tout" />
          <form id="t-form" className="tline">
            <span>❯</span>
            <input id="t-in" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Command" />
          </form>
        </div>
      </div>

      <main>
        <section className="hero" id="top">
          <div className="wrap">
            <p className="prompt" aria-hidden="true">
              <span className="u">{site.slug}@dev</span>:<span className="d">~</span>$ <span id="pcmd" />
              <span className="cur" />
            </p>
            <p className="hi"><span className="cm">{"// "}</span>hi, I’m a {site.role.toLowerCase()}</p>
            <h1 id="name">{site.name}</h1>
            <div className="role">
              I build <span id="typed">{site.roles[0]}</span>
              <span className="caret" />
            </div>
            <p className="sub">{site.intro}</p>
            <div className="btns">
              <a className="btn main mag" href="#work">Explore my work</a>
              <a className="btn mag" href="#contact">Hire me</a>
            </div>
            <div className="scrollcue"><i />Scroll to fly through · press and hold the laptop</div>
          </div>
        </section>

        <div className="marq" aria-hidden="true"><div id="marq" /></div>

        <section className="sec" id="about">
          <div className="wrap">
            <div className="about-grid">
              <div className="panel glass rv">
                <span className="kicker">{"// about.ts"}</span>
                <h2>My stack, orbiting one idea: ship it well.</h2>
                <p>
                  I own the whole path: data model, API, UI, auth, admin panel and the deploy at the end. Short fixes or
                  long-term builds, I write code the next developer can read.
                </p>
              </div>
              <div className="editor rv" aria-label="Developer profile as code">
                <div className="etabs" role="tablist">
                  <button role="tab" aria-selected="true" data-f="ts"><i style={{ color: "#79c2ff" }}>TS</i>about.ts</button>
                  <button role="tab" aria-selected="false" data-f="json"><i style={{ color: "#ffc857" }}>{"{}"}</i>stack.json</button>
                  <button role="tab" aria-selected="false" data-f="md"><i style={{ color: "#82aaff" }}>M↓</i>README.md</button>
                </div>
                <div className="ecode">
                  <div className="ln" id="lnums" />
                  <pre id="code" />
                </div>
                <div className="estat"><span>TypeScript · Prettier ✓</span><span>0 errors · 0 warnings</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="education">
          <div className="wrap">
            <div className="edu-grid">
              <div className="panel glass rv">
                <span className="kicker" style={vars({ "--kc": "#c792ea" })}>{"// education.md"}</span>
                <h2>{edu.short} diploma, {edu.institute}</h2>
                <p className="edu-full">{edu.diploma}</p>
                <p className="edu-meta">
                  <span className="chip">{edu.short}</span>
                  <span className="chip">{edu.institute}</span>
                  {edu.years && <span className="chip">{edu.years}</span>}
                </p>
                <p>{edu.summary}</p>
                {edu.previous.map((p) => (
                  <p key={p.title} className="edu-prev">
                    <span className="cm">{"// before that: "}</span>
                    {p.title}
                    {p.institute && `, ${p.institute}`}
                  </p>
                ))}
              </div>
              <div className="edu-card glass rv">
                <p className="crumb">~/education/<b>{edu.short.toLowerCase()}</b> · status: completed ✓</p>
                <ul>
                  {edu.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="experience">
          <div className="wrap">
            <div className="exp-grid">
              <div className="rv">
                <span className="kicker" style={vars({ "--kc": "#ff8a65" })}>{"// experience.log"}</span>
                <h2>Where I’ve worked</h2>
              </div>
              {site.experience.map((x) => (
                <article key={x.role} className="exp-card glass rv" style={vars({ "--c": x.c })}>
                  <p className="crumb">
                    ~/experience/<b>{x.short.toLowerCase()}</b> · {x.duration}
                  </p>
                  <h3>{x.role}</h3>
                  <p className="exp-co">{x.company}</p>
                  <p>{x.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div id="work" />
        <div id="projects" />

        <section className="sec" id="process">
          <div className="wrap">
            <div className="rv">
              <span className="kicker" style={vars({ "--kc": "var(--sun)" })}>$ git log --graph</span>
              <h2>How a project ships with me</h2>
            </div>
            <div className="git" id="git" />
          </div>
        </section>

        <section className="sec" id="services">
          <div className="wrap">
            <div className="rv">
              <span className="kicker" style={vars({ "--kc": "var(--sky)" })}>services()</span>
              <h2>What I can build for you</h2>
            </div>
            <div className="svcgrid" id="svc" />
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div className="rv">
              <span className="kicker" style={vars({ "--kc": "var(--coral)" })}>POST /api/contact</span>
              <h2>Let’s build something people remember.</h2>
              <span className="mail">{site.email}</span>
              <p className="loc">📍 {site.location}</p>
              <div className="btns">
                <a className="btn main mag" href={`mailto:${site.email}`}>Email me</a>
                {site.links.upwork && <a className="btn mag" href={site.links.upwork}>Upwork</a>}
                <a className="btn mag" href={site.links.github}>GitHub</a>
                <a className="btn mag" href={site.links.linkedin}>LinkedIn</a>
              </div>
            </div>
            <form id="form" className="glass rv" noValidate>
              <div className="row2">
                <label htmlFor="f-name"><span className="t">name<b>: string</b></span><input id="f-name" required autoComplete="name" /></label>
                <label htmlFor="f-email"><span className="t">email<b>: string</b></span><input id="f-email" type="email" required autoComplete="email" /></label>
              </div>
              <label htmlFor="f-type">
                <span className="t">type<b>: ProjectType</b></span>
                <select id="f-type">
                  <option>New web app</option>
                  <option>Fix or improve an existing app</option>
                  <option>Admin panel / dashboard</option>
                  <option>AI chatbot integration</option>
                  <option>Long-term contract</option>
                </select>
              </label>
              <label htmlFor="f-msg"><span className="t">message<b>: string</b></span><textarea id="f-msg" required /></label>
              <button className="btn main" type="submit" style={{ fontFamily: "var(--mono)" }}>await sendMessage() ⏎</button>
              <p id="sent" role="status" />
            </form>
          </div>
        </section>
      </main>

      <footer>
        <span>© <span id="yr" /> {site.name} · {site.role}</span>
        <span className="tip">Psst… press Ctrl K for commands, or ` for the terminal</span>
        <span>{edu.short} · {edu.institute}</span>
      </footer>

      <Script src="/engine.js" strategy="afterInteractive" />
    </>
  );
}
