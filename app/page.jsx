import Header from '@/components/Header';
import ContactForm from '@/components/ContactForm';
import ClientSites from '@/components/ClientSites';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import { Mark, Wordmark } from '@/components/Logo';
import { site, stats, clientNames, services, caseStudies, moreWork, steps, why, faqs } from '@/data/site';

const year = new Date().getFullYear();

function Browser({ url, children, className = '' }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar"><i /><i /><i /><span>{url}</span></div>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="glow" aria-hidden="true" />
          <div className="grid-bg" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="pill"><span className="dot" />Software house · Working with clients worldwide</p>
              <h1>We engineer software that <b>moves your business forward.</b></h1>
              <p className="lead">
                Websites, e-commerce stores, business systems, AI and video content — designed, built and supported by one team, from first sketch to launch and long after.
              </p>
              <div className="row">
                <a className="btn btn-pink" href="#contact">Book a free consultation <Icon name="arrow" size={18} /></a>
                <a className="btn btn-ghost" href="#work">See our work</a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <Browser url="smartsociety.runasp.net" className="hv hv-1">
                <img src="/work/smartsociety-dash.jpg" alt="" />
              </Browser>
              <Browser url="baitalmisk.com" className="hv hv-2">
                <img src="/work/baitalmisk-cover.jpg" alt="" />
              </Browser>
              <Browser url="gabanational" className="hv hv-3">
                <img src="/work/gabanational-cover.jpg" alt="" />
              </Browser>
            </div>
          </div>

          <div className="wrap">
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* CLIENT MARQUEE */}
        <section className="marquee" aria-label="Businesses we have worked with">
          <p className="marquee-label">Trusted by growing businesses</p>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div className="marquee-row" key={k} aria-hidden={k === 1}>
                {clientNames.map((n) => <span key={n + k}>{n}</span>)}
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <div>
                <p className="kicker">What we do</p>
                <h2>Everything you need to <b>build, launch and grow.</b></h2>
              </div>
              <p className="muted">One partner for design, engineering and content — so nothing gets lost between vendors.</p>
            </div>
            <div className="services">
              {services.map((s) => (
                <article key={s.title} className="service reveal">
                  <span className="ico"><Icon name={s.icon} size={26} /></span>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                  <p className="techs">{s.stack}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section id="work" className="section tint">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <div>
                <p className="kicker">Case studies</p>
                <h2>Platforms we’ve <b>designed and built.</b></h2>
              </div>
              <p className="muted">E-commerce and full-stack systems across Next.js, ASP.NET Core, MERN and PHP. Hover a screenshot to scroll through the real product.</p>
            </div>

            <div className="cases">
              {caseStudies.map((c, i) => (
                <article key={c.id} className={`case reveal${i % 2 ? ' flip' : ''}`}>
                  <div className="case-media">
                    {c.shot ? (
                      <Browser url={c.url ? c.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : c.name.toLowerCase().replace(/[^a-z0-9]/g, '')}>
                        <div className="scroll-shot tall" role="img" aria-label={`${c.name} screenshot`} style={{ backgroundImage: `url(${c.shot})` }} />
                      </Browser>
                    ) : (
                      <div className="module-map">
                        <p className="mm-title">{c.name}</p>
                        <div className="mm-cols">
                          {c.modules.map((m) => (
                            <div key={m.title} className="mm-col">
                              <strong>{m.title}</strong>
                              {m.items.map((it) => <span key={it}>{it}</span>)}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="case-copy">
                    <p className="case-kind"><span className="badge">{c.tech}</span>{c.kind}</p>
                    <h3>{c.name}</h3>
                    <p className="case-sum">{c.summary}</p>
                    <ul className="checks">
                      {c.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}
                    </ul>
                    <div className="chips">{c.stack.map((t) => <span key={t}>{t}</span>)}</div>
                    {c.url && (
                      <a className="btn btn-navy" href={c.url} target="_blank" rel="noopener noreferrer">View live project <Icon name="arrow" size={18} /></a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENT WEBSITES */}
        <section id="clients" className="section">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <div>
                <p className="kicker">Client websites</p>
                <h2>Live sites for <b>real businesses.</b></h2>
              </div>
              <p className="muted">Shopify stores, WordPress sites and custom builds running today for brands, retailers and service businesses.</p>
            </div>
            <div className="reveal"><ClientSites /></div>

            <div className="more reveal">
              <h3 className="more-title">More client work</h3>
              <div className="more-grid">
                {moreWork.map((m) => (
                  <div key={m.name + m.what} className="more-card">
                    <p className="more-what">{m.what}</p>
                    <h4>{m.name}</h4>
                    <p className="muted">{m.text}</p>
                    <p className="techs">{m.tags}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="section dark">
          <div className="wrap stack-lg">
            <div className="head-row reveal">
              <div>
                <p className="kicker light">How we work</p>
                <h2>A clear process, <b>from idea to impact.</b></h2>
              </div>
              <p className="muted-light">No black boxes. You see a working demo every sprint and approve each step before we move on.</p>
            </div>
            <ol className="steps">
              {steps.map((p, i) => (
                <li key={p.title} className="reveal">
                  <span className="step-n">{i + 1}</span>
                  <span className="when">{p.when}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHY + FOUNDER */}
        <section id="about" className="section">
          <div className="wrap why-grid">
            <div className="founder reveal">
              <Mark size={56} light={false} />
              <p className="kicker">About KaverixTech</p>
              <h2>Small team. <b>Senior standards.</b></h2>
              <p className="muted">
                KaverixTech was founded by {site.founder}, a full-stack developer who has shipped ASP.NET Core, MERN, PHP, Shopify and WordPress projects for clients across different countries. Every project is led personally — you always talk to the person building your product.
              </p>
              <div className="row">
                <a className="btn btn-navy" href={site.social.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
                <a className="btn btn-line" href={site.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
            <div className="why">
              {why.map((y) => (
                <div key={y.title} className="why-item reveal">
                  <span className="why-ico"><Icon name="check" size={20} /></span>
                  <h3>{y.title}</h3>
                  <p className="muted">{y.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section tint">
          <div className="wrap faq-grid">
            <div className="reveal">
              <p className="kicker">FAQ</p>
              <h2>Questions, <b>answered.</b></h2>
              <p className="muted faq-note">Can’t find what you need? Message us on WhatsApp and we’ll reply the same day.</p>
            </div>
            <div className="faqs">
              {faqs.map((f) => (
                <details key={f.q} className="faq reveal">
                  <summary>{f.q}<Icon name="plus" size={20} className="faq-ico" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section dark contact">
          <div className="glow glow-2" aria-hidden="true" />
          <div className="wrap split">
            <div className="stack reveal">
              <p className="kicker light">Start a project</p>
              <h2 className="big">Have an idea? <b>Let’s build it together.</b></h2>
              <p className="lead">Tell us what you need. We reply within one business day with next steps and a rough estimate.</p>
              <ul className="contact-list">
                <li><Icon name="mail" size={20} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
                {site.phone && <li><Icon name="phone" size={20} /><a href={site.phoneHref}>{site.phone}</a></li>}
                <li><Icon name="pin" size={20} /><span>{site.city}</span></li>
              </ul>
              <a className="btn btn-wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap stack-lg">
          <div className="foot-grid">
            <div className="stack">
              <a href="#top" className="brand" aria-label="KaverixTech home"><Mark size={36} /><Wordmark /></a>
              <p>Custom software, websites, e-commerce, AI and video content — engineered for clients worldwide.</p>
            </div>
            <div className="foot-col"><b>Services</b>{services.slice(0, 6).map((s) => <a key={s.title} href="#services">{s.title}</a>)}</div>
            <div className="foot-col"><b>Company</b><a href="#work">Case studies</a><a href="#clients">Clients</a><a href="#process">Process</a><a href="#about">About</a><a href="#faq">FAQ</a></div>
            <div className="foot-col">
              <b>Contact</b>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              {site.phone && <a href={site.phoneHref}>{site.phone}</a>}
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={site.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
          <div className="foot-bottom"><span>© {year} KaverixTech. All rights reserved.</span><span>kaverixtech.com</span></div>
        </div>
      </footer>

      <a className="wa-float" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c0-.1-.2-.2-.4-.3Z" /></svg>
      </a>
      <Reveal />
    </>
  );
}
