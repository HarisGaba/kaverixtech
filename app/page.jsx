import Header from '@/components/Header';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';
import { Wordmark } from '@/components/Logo';
import { site, tech, services, steps, industries, projects, clients, why } from '@/data/site';

const year = new Date().getFullYear();

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="grid-bg" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="pill"><span className="dot" />Software house · Karachi to the world</p>
              <h1>We engineer software that <b>moves your business forward.</b></h1>
              <p className="lead">
                KaverixTech designs and builds custom web platforms, mobile apps, ERP systems and AI solutions — from first sketch to launch, and long after.
              </p>
              <div className="row">
                <a className="btn btn-pink" href="#contact">Book a free consultation</a>
                <a className="btn btn-ghost" href="#work">See our work</a>
              </div>
              <ul className="ticks">
                <li>Fixed-scope or dedicated teams</li><li>Weekly demos</li><li>Support after go-live</li>
              </ul>
            </div>

            <div className="mock" aria-hidden="true">
              <div className="win">
                <div className="win-bar"><i /><i /><i /><span>dashboard.client-app.com</span></div>
                <div className="win-body">
                  <div className="win-side"><b>Overview</b><span>Orders</span><span>Inventory</span><span>Customers</span><span>Reports</span></div>
                  <div className="win-main">
                    <div className="kpis">
                      <div><small>Revenue</small><strong>↑ 24%</strong></div>
                      <div><small>Orders</small><strong>1,284</strong></div>
                      <div><small>Uptime</small><strong>99.9%</strong></div>
                    </div>
                    <div className="bars">
                      {[35, 50, 42, 64, 58, 78, 95].map((h, i) => (
                        <span key={i} style={{ height: h + '%', animationDelay: i * 0.08 + 's' }} className={i === 6 ? 'hot' : i === 3 || i === 5 ? 'sky' : ''} />
                      ))}
                    </div>
                    <pre className="code">
                      <em>const</em> app = <u>kaverix</u>.build({'{'}{'\n'}  web: <b>'React + .NET'</b>,{'\n'}  mobile: <b>'Flutter'</b>, ai: <b>true</b> {'}'});
                    </pre>
                  </div>
                </div>
              </div>
              <div className="phone">
                <div>
                  <small>Mobile app</small>
                  <strong>Order #4821 is on the way</strong>
                  <div className="track"><span /></div>
                  <div className="ph-card" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECH */}
        <section className="tech">
          <div className="wrap tech-row">
            <span className="tech-label">Technologies we build with</span>
            {tech.map((t) => <span key={t}>{t}</span>)}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <h2>Everything you need to <b>build, launch and scale.</b></h2>
              <p className="muted">One partner for strategy, design, engineering and content — so nothing gets lost between vendors.</p>
            </div>
            <div className="cards-3">
              {services.map((s) => (
                <article key={s.title} className={`card service reveal${s.wide ? ' wide' : ''}`}>
                  <div className="tag">{s.tag}</div>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                  <p className="techs">{s.stack}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="section dark">
          <div className="wrap stack-lg">
            <h2 className="reveal">A clear process, <b>from idea to impact.</b></h2>
            <ol className="steps">
              {steps.map((p) => (
                <li key={p.title} className="reveal">
                  <span className="when">{p.when}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="section tint">
          <div className="wrap split">
            <div className="stack reveal">
              <h2>Built for the way <b>your industry works.</b></h2>
              <p className="muted">We learn your operations before we write code — branches, stock, staff, customers — then build software that fits them.</p>
              <a className="btn btn-navy" href="#contact">Discuss your industry</a>
            </div>
            <div className="ind-grid">
              {industries.map((i) => (
                <div key={i.name} className="ind reveal"><strong>{i.name}</strong><span>{i.text}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="work" className="section">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <h2>Projects we’ve <b>shipped.</b></h2>
              <p className="muted">Full-stack platforms across MERN, ASP.NET Core and PHP — live and ready to explore.</p>
            </div>
            <div className="cards-2">
              {projects.map((w) => (
                <article key={w.name} className="card project reveal">
                  <div className={`cover c-${w.color}`}>
                    <span className="chip">{w.kind}</span>
                    <strong>{w.name}</strong>
                  </div>
                  <div className="body">
                    <h3>{w.title}</h3>
                    <p className="muted">{w.text}</p>
                    <p className="techs">{w.stack}</p>
                    {w.url && <a className="link" href={w.url} target="_blank" rel="noopener noreferrer">View live project →</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section id="clients" className="section tint">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <h2>Work for <b>our clients.</b></h2>
              <p className="muted">Websites, business systems and video content delivered for real businesses in Karachi.</p>
            </div>
            <div className="cards-2">
              {clients.map((c) => (
                <article key={c.name} className="card project reveal">
                  {c.image ? (
                    <img className="shot" src={c.image} alt={`${c.name} — ${c.what}`} loading="lazy" />
                  ) : (
                    <div className="shot shot-empty"><span>{c.name}</span></div>
                  )}
                  <div className="body">
                    <small className="muted">{c.kind}</small>
                    <h3 className="client-name">{c.name}</h3>
                    <p className="what">{c.what}</p>
                    <p className="muted">{c.text}</p>
                    <p className="techs">{c.stack}</p>
                    {c.url && <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">Visit website →</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section id="about" className="section">
          <div className="wrap">
            <div className="why reveal">
              <div className="why-head">
                <h2>Why teams choose <b>KaverixTech</b></h2>
                <p>A young, hungry team with a senior mindset: we own outcomes, not just tickets.</p>
              </div>
              {why.map((y) => (
                <div key={y.title} className="why-item">
                  <span className="bar" />
                  <h3>{y.title}</h3>
                  <p>{y.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section dark">
          <div className="wrap split">
            <div className="stack reveal">
              <h2 className="big">Have an idea? <b>Let’s build it together.</b></h2>
              <p className="lead">Tell us what you need. We reply within one business day with next steps and a rough estimate.</p>
              <ul className="contact-list">
                <li><b>Email</b><a href={`mailto:${site.email}`}>{site.email}</a></li>
                {site.phone && <li><b>Phone</b><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
                <li><b>Office</b><span>{site.city}</span></li>
              </ul>
              {site.whatsapp && (
                <a className="btn btn-ghost" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              )}
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap stack-lg">
          <div className="foot-grid">
            <div className="stack">
              <Wordmark />
              <p>Custom software, web and mobile apps, AI and video content — engineered in Karachi for clients worldwide.</p>
            </div>
            <div className="foot-col"><b>Services</b>{services.map((s) => <a key={s.title} href="#services">{s.title}</a>)}</div>
            <div className="foot-col"><b>Company</b><a href="#about">About</a><a href="#process">Process</a><a href="#work">Work</a><a href="#contact">Contact</a></div>
            <div className="foot-col">
              <b>Follow</b>
              {Object.entries(site.social).filter(([, u]) => u).map(([k, u]) => (
                <a key={k} href={u} target="_blank" rel="noopener noreferrer" style={{ textTransform: 'capitalize' }}>{k === 'github' ? 'GitHub' : k === 'linkedin' ? 'LinkedIn' : k}</a>
              ))}
            </div>
          </div>
          <div className="foot-bottom"><span>© {year} KaverixTech. All rights reserved.</span><span>kaverixtech.com</span></div>
        </div>
      </footer>
      <Reveal />
    </>
  );
}
