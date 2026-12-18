"use client";

import { useEffect, useState } from "react";

const services = [
  { n: "01", title: "Digital engineering", desc: "From product strategy to production-grade platforms, we turn complex ideas into elegant, resilient software.", tags: ["Web platforms", "Product development", "Modernisation"] },
  { n: "02", title: "Enterprise technology", desc: "Connect the systems that run your business. Simplify operations with thoughtful architecture and integration.", tags: ["Enterprise apps", "System integration", "Workflow design"] },
  { n: "03", title: "Cloud & platforms", desc: "Build for scale with secure cloud foundations, automated delivery and infrastructure that keeps teams moving.", tags: ["Cloud architecture", "DevOps", "Platform engineering"] },
  { n: "04", title: "AI & automation", desc: "Make intelligent technology useful. Identify high-value opportunities and put practical automation to work.", tags: ["AI integration", "Process automation", "Data experiences"] },
];

const projects = [
  { type: "ENTERPRISE INTEGRATION", title: "Connected operations", desc: "Bringing business systems together through reliable, observable integration patterns.", number: "01", color: "blue" },
  { type: "DIGITAL PRODUCT", title: "A better way to work", desc: "A streamlined digital experience designed around the people who use it every day.", number: "02", color: "violet" },
  { type: "CLOUD & AUTOMATION", title: "Built to move faster", desc: "Modern delivery foundations that help teams ship confidently and scale responsibly.", number: "03", color: "cyan" },
];

const capabilities = ["Strategy & architecture", "Custom software", "Enterprise integration", "Cloud engineering", "AI enablement", "Quality engineering", "Experience design", "Managed technology"];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFormError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong. Please try again.");
      setSent(true);
      form.reset();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Unable to send your message.");
    } finally {
      setSending(false);
    }
  }

  const faqs = [
    ["What kind of projects does DUMLN take on?", "We work across custom software, enterprise technology, integrations, cloud platforms and practical AI adoption. The right engagement starts with your goals, constraints and users."],
    ["Can you work with an existing team or platform?", "Yes. We can collaborate with internal teams, extend existing systems and help modernise technology without forcing unnecessary rebuilds."],
    ["How do we get started?", "Share a little about the challenge you are solving. We will review the context and arrange an introductory conversation to understand fit, outcomes and next steps."],
  ];

  return (
    <main>
      <div className="announcement"><span className="status-dot" /> INDEPENDENT THINKING. ENGINEERED IMPACT. <span className="announcement-right">A technology partner for what&apos;s next <span>↗</span></span></div>
      
<header
  className={`site-header floating-nav ${scrolled ? "is-scrolled" : ""}`}
  onMouseMove={(event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    event.currentTarget.style.setProperty(
      "--nav-tilt-x",
      `${x * 2.2}deg`
    );

    event.currentTarget.style.setProperty(
      "--nav-tilt-y",
      `${-y * 2.2}deg`
    );
  }}
  onMouseLeave={(event) => {
    event.currentTarget.style.setProperty("--nav-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--nav-tilt-y", "0deg");
  }}
>
        <a className="brand" href="#home" aria-label="DUMLN home"><span className="brand-mark">D<span>.</span></span><span className="brand-name">DUMLN</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {[["What we do", "#services"], ["Our approach", "#approach"], ["Work", "#work"], ["Insights", "#insights"], ["About", "#about"]].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <Arrow diagonal /></a>
        </nav>
        <a className="header-cta" href="#contact">Start a conversation <Arrow diagonal /></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> TECHNOLOGY &amp; SOFTWARE ENGINEERING</div>
          <h1>Engineering<br /><span className="gradient-text">what&apos;s next.</span></h1>
          <p className="hero-copy">We turn ambitious ideas into meaningful digital experiences. Strategy, software and intelligent technology — built to move your business forward.</p>
          <div className="hero-actions"><a className="button button-primary" href="#contact">Let&apos;s build together <Arrow diagonal /></a><a className="text-link" href="#services">Explore our capabilities <Arrow /></a></div>
          <div className="hero-foot"><span><i className="mini-dot" /> BUILT FOR AMBITION</span><span>01 / 04 — DIGITAL. CONNECTED. INTELLIGENT.</span></div>
        </div>
        <div className="hero-visual" aria-label="Abstract luminous digital architecture illustration">
          <div className="visual-ring ring-a" /><div className="visual-ring ring-b" /><div className="visual-ring ring-c" />
          <div className="visual-core"><div className="core-cross">✳</div><span>DUMLN<br />SYSTEMS</span></div>
          <div className="visual-label label-top">IDEAS → IMPACT</div><div className="visual-label label-bottom">DESIGN / ENGINEER / EVOLVE</div>
          <div className="floating-chip chip-one"><span className="chip-icon">⌘</span><span>INTELLIGENT<br />SYSTEMS</span></div>
          <div className="floating-chip chip-two"><span className="chip-pulse" /> ALWAYS EVOLVING</div>
        </div>
        <a href="#intro" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro section-pad" id="intro">
        <div className="section-kicker reveal">01 — THE BIG PICTURE</div>
        <div className="intro-layout">
          <h2 className="reveal">Technology should make the <span className="muted">complex</span> feel simple.</h2>
          <div className="intro-aside reveal"><p>Progress is not about adding more technology. It&apos;s about making the right technology work beautifully together.</p><a className="text-link" href="#about">Get to know DUMLN <Arrow diagonal /></a></div>
        </div>
        <div className="metrics reveal"><div><strong>01<span>—</span></strong><small>ONE CONNECTED<br />PERSPECTIVE</small></div><div><strong>∞</strong><small>ROOM TO<br />EVOLVE</small></div><div><strong>↗</strong><small>BUILT AROUND<br />YOUR OUTCOMES</small></div><div className="metric-note">A considered approach.<br />A measurable difference.</div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-top"><div><div className="section-kicker reveal">02 — WHAT WE DO</div><h2 className="section-title reveal">Good thinking.<br /><span className="muted">Great engineering.</span></h2></div><p className="section-description reveal">We bring the right people, practices and technology together to solve the challenges that matter.</p></div>
        <div className="service-list">{services.map((service) => <article className="service-row reveal" key={service.n}><span className="service-number">{service.n}</span><div className="service-main"><h3>{service.title}</h3><p>{service.desc}</p><div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><a href="#contact" className="circle-link" aria-label={`Discuss ${service.title}`}><Arrow diagonal /></a></article>)}</div>
      </section>

      <section className="manifesto" id="approach">
        <div className="manifesto-grid" />
        <div className="manifesto-inner section-pad">
          <div className="section-kicker reveal">03 — OUR APPROACH</div>
          <p className="manifesto-line reveal">Less noise.<br /><span className="gradient-text">More signal.</span></p>
          <div className="manifesto-bottom reveal"><p>We start with the problem, not the product. We stay curious, challenge assumptions and focus on outcomes that last beyond launch day.</p><a className="button button-outline" href="#contact">Discover our approach <Arrow diagonal /></a></div>
        </div>
      </section>

      <section className="capabilities section-pad">
        <div className="section-kicker reveal">04 — HOW WE HELP</div>
        <div className="capability-layout"><h2 className="section-title reveal">One partner.<br /><span className="muted">Connected capabilities.</span></h2><div className="capability-grid reveal">{capabilities.map((item, i) => <div className="capability" key={item}><span>0{i + 1}</span>{item}<Arrow diagonal /></div>)}</div></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-top"><div><div className="section-kicker reveal">05 — SELECTED THINKING</div><h2 className="section-title reveal">Built around<br /><span className="muted">what matters.</span></h2></div><p className="section-description reveal">A glimpse into the kinds of challenges we love to solve. Project stories will grow here as our work takes shape.</p></div>
        <div className="project-grid">{projects.map((project) => <article className={`project-card ${project.color} reveal`} key={project.number}><div className="project-art"><div className="art-grid" /><div className="art-shape"><span>{project.number}</span></div><span className="art-caption">DUMLN / FIELD NOTES</span></div><div className="project-meta"><span>{project.type}</span><span>{project.number} / 03</span></div><h3>{project.title}</h3><p>{project.desc}</p><span className="project-link">Explore the possibility <Arrow diagonal /></span></article>)}</div>
        <p className="work-note">Illustrative capability concepts — not client case studies.</p>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-left"><div className="section-kicker reveal">06 — WHO WE ARE</div><h2 className="section-title reveal">Curious minds.<br /><span className="muted">Clear intent.</span></h2></div>
        <div className="about-right reveal"><p className="about-lead">DUMLN is a technology consulting and software engineering company built around a simple belief: the best digital solutions begin with understanding people.</p><p>We bring a practical, collaborative mindset to every engagement — connecting business context with thoughtful design and dependable engineering. We are here to make technology more useful, more human and ready for what comes next.</p><a href="#contact" className="text-link">Meet your next technology partner <Arrow diagonal /></a></div>
      </section>

      <section className="insights section-pad" id="insights">
        <div className="section-top"><div><div className="section-kicker reveal">07 — IDEAS IN MOTION</div><h2 className="section-title reveal">Stay curious.<br /><span className="muted">Keep evolving.</span></h2></div><p className="section-description reveal">Perspectives on technology, engineering and the changing shape of business.</p></div>
        <div className="insight-placeholder reveal"><div className="insight-symbol">✳</div><div><span>THE DUMLN JOURNAL</span><h3>Fresh thinking is<br />on its way.</h3><p>Our insights and perspectives are coming soon.</p></div><span className="insight-index">COMING SOON / 2026</span></div>
      </section>

      <section className="faq section-pad">
        <div className="faq-heading"><div className="section-kicker reveal">08 — GOOD TO KNOW</div><h2 className="section-title reveal">A few things<br /><span className="muted">you might ask.</span></h2></div>
        <div className="faq-list reveal">{faqs.map(([q, a], i) => <div className={`faq-item ${activeFaq === i ? "active" : ""}`} key={q}><button onClick={() => setActiveFaq(activeFaq === i ? null : i)} aria-expanded={activeFaq === i}><span>0{i + 1}</span>{q}<b>{activeFaq === i ? "−" : "+"}</b></button>{activeFaq === i && <p>{a}</p>}</div>)}</div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-glow" />
        <div className="contact-copy"><div className="section-kicker reveal">09 — YOUR NEXT MOVE</div><h2 className="reveal">Have a big<br />idea? <span className="gradient-text">Let&apos;s talk.</span></h2><p className="reveal">Tell us what you&apos;re working on. We&apos;ll bring curiosity, clarity and a point of view.</p><div className="contact-direct reveal"><span>EMAIL US</span><a href="mailto:hello@dumln.com">hello@dumln.com <Arrow diagonal /></a><small>Configure this mailbox before publishing.</small></div></div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-heading"><span>START A CONVERSATION</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div>
          <label>Your name *<input name="name" placeholder="How should we address you?" required minLength={2} /></label>
          <label>Work email *<input name="email" type="email" placeholder="you@company.com" required /></label>
          <label>What can we help with? *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Custom software development</option><option>Enterprise technology & integration</option><option>Cloud & platform engineering</option><option>AI & automation</option><option>Something else</option></select></label>
          <label>Tell us a little about your project *<textarea name="message" rows={3} placeholder="A little context goes a long way..." required minLength={10} /></label>
          <input className="honeypot" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {formError && <p className="form-error" role="alert">{formError}</p>}
          {sent ? <p className="form-success" role="status">Thanks — your message has been received.</p> : <button className="button button-primary submit-button" disabled={sending}>{sending ? "Sending..." : "Send your enquiry"} <Arrow diagonal /></button>}
          <p className="form-privacy">By submitting, you agree that DUMLN may contact you about your enquiry.</p>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">D<span>.</span></span><span className="brand-name">DUMLN</span></a><p>Engineering what&apos;s next.<br />One thoughtful solution at a time.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DUMLN. ALL RIGHTS RESERVED.</span><span>BUILT WITH INTENT. DESIGNED FOR WHAT&apos;S NEXT.</span><div><a href="mailto:hello@dumln.com">EMAIL</a><a href="#contact">CONTACT</a></div></div>
      </footer>
    </main>
  );
}
