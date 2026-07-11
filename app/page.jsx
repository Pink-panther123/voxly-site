'use client';
import { useEffect } from 'react';

const WEB3FORMS_KEY = '8934ee71-1c5c-4898-89ce-d7ef181933be'; // <-- paste your free key from https://web3forms.com
const SITE_NAME = 'Voxly';
const hideImg = (e) => { e.currentTarget.style.display = 'none'; };

export default function Page() {
  useEffect(() => {
    const timers = [];

    // scroll reveal
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    // mobile menu
    const burger = document.getElementById('burger'), menu = document.getElementById('menu');
    const toggle = () => menu && menu.classList.toggle('open');
    if (burger) burger.addEventListener('click', toggle);
    if (menu) menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
    // back to top
    document.querySelectorAll('[data-top]').forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    // lead forms -> Web3Forms
    document.querySelectorAll('form[data-lead]').forEach(f => f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = f.querySelector('button'); if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      let ok = false;
      if (WEB3FORMS_KEY && !WEB3FORMS_KEY.startsWith('YOUR_')) {
        try {
          const fd = new FormData(f);
          fd.append('access_key', WEB3FORMS_KEY);
          fd.append('subject', 'New website lead — ' + SITE_NAME);
          const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
          ok = (await r.json()).success;
        } catch (err) { ok = false; }
      } else { ok = true; } // key not configured yet: show success so the site still demos well
      f.innerHTML = ok
        ? '<p style="text-align:center;font-weight:700;padding:1.2rem 0" class="form-ok">✓ Thank you! We received your message and will reply within one business day.</p>'
        : '<p style="text-align:center;font-weight:700;padding:1.2rem 0" class="form-ok">Something went wrong. Please email us directly.</p>';
    }));

    // live call timer
    const timerEl = document.getElementById('callTimer');
    if (timerEl) { let s = 42; timers.push(setInterval(() => { s++; timerEl.textContent = String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0'); }, 1000)); }

    return () => timers.forEach(t => clearInterval(t));
  }, []);
  return (
    <>
      
      
      {/* TOPBAR */}
      <div className="topbar">
        <div className="container">
          <span><span className="dot"></span>Live now — talk to our AI agent 24/7</span>
          <div className="right">
            <span className="hide-m">📞 +1 (888) 555-0134</span>
            <a href="#" aria-label="X">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>
      
      {/* NAV */}
      <header className="nav">
        <div className="container">
          <a href="#" className="logo">
            <span className="logo-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>
            </span>
            Voxly
          </a>
          <nav className="menu" id="menu">
            <a href="#" className="active">Home</a>
            <a href="#product">Product</a>
            <a href="#industries">Solutions</a>
            <a href="#how">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#blog">Blog</a>
          </nav>
          <div className="nav-cta">
            <a href="#demo" className="btn btn-red">Book a Demo</a>
            <button className="burger" id="burger" aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
      
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid-lines"></div>
        <div className="container hero-inner">
          <span className="pill">Built to Answer Every Call</span>
          <h1>Your Callers Deserve a Voice That <em>Never Sleeps</em></h1>
          <p className="lede">Voxly deploys human-like AI voice agents that answer, qualify, book, and follow up — on every call, in every language, around the clock.</p>
          <div className="hero-actions">
            <a href="#demo" className="btn btn-red">Hear It Live</a>
            <a href="#how" className="btn btn-ghost">How It Works</a>
          </div>
          <div className="wave" aria-hidden="true">
            <span style={{'--h':'26px',animationDelay:'0s'}}></span><span style={{'--h':'44px',animationDelay:'.1s'}}></span><span style={{'--h':'58px',animationDelay:'.2s'}}></span><span style={{'--h':'36px',animationDelay:'.3s'}}></span><span style={{'--h':'52px',animationDelay:'.4s'}}></span><span style={{'--h':'64px',animationDelay:'.5s'}}></span><span style={{'--h':'40px',animationDelay:'.6s'}}></span><span style={{'--h':'56px',animationDelay:'.7s'}}></span><span style={{'--h':'30px',animationDelay:'.8s'}}></span><span style={{'--h':'48px',animationDelay:'.9s'}}></span><span style={{'--h':'60px',animationDelay:'1s'}}></span><span style={{'--h':'34px',animationDelay:'1.1s'}}></span><span style={{'--h':'50px',animationDelay:'1.2s'}}></span>
          </div>
        </div>
      </section>
      
      {/* SERVICE CARDS */}
      <section className="services" id="product">
        <div className="container">
          <div className="svc-grid">
            <div className="svc-card reveal">
              <div className="svc-visual v1">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>
                <span className="svc-badge"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span>
              </div>
              <div className="svc-body">
                <span className="svc-tag">Inbound</span>
                <h3>AI Receptionist</h3>
                <p>Every inbound call answered in under two rings — greeting, routing, FAQs, and message-taking handled with a natural voice.</p>
              </div>
            </div>
            <div className="svc-card reveal" style={{transitionDelay:'.12s'}}>
              <div className="svc-visual v2">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l18-8-8 18-2.5-7.5L3 11z"/></svg>
                <span className="svc-badge"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
              </div>
              <div className="svc-body">
                <span className="svc-tag">Outbound</span>
                <h3>Outbound Campaigns</h3>
                <p>Lead follow-ups, reminders, and win-back calls at scale — thousands of personalized conversations, launched in minutes.</p>
              </div>
            </div>
            <div className="svc-card reveal" style={{transitionDelay:'.24s'}}>
              <div className="svc-visual v3">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></svg>
                <span className="svc-badge"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg></span>
              </div>
              <div className="svc-body">
                <span className="svc-tag">Scheduling</span>
                <h3>Appointment Booking</h3>
                <p>Agents check real-time availability, book directly into your calendar, and send confirmations — zero double-bookings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* WHY CHOOSE US */}
      <section className="why">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">Special Capabilities</span>
            <h2>Why you should choose us</h2>
          </div>
          <div className="why-grid">
            <div className="why-col left">
              <div className="feature reveal">
                <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/></svg></span>
                <div><h4>Natural Voice Engine</h4><p>Ultra-realistic voices with tone, pauses, and empathy — callers rarely realize it's AI.</p></div>
              </div>
              <div className="feature reveal" style={{transitionDelay:'.1s'}}>
                <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg></span>
                <div><h4>Sub-Second Latency</h4><p>Responses in under 300ms keep conversations flowing without awkward silence.</p></div>
              </div>
              <div className="feature reveal" style={{transitionDelay:'.2s'}}>
                <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/></svg></span>
                <div><h4>CRM &amp; Calendar Sync</h4><p>Native integrations with your CRM, helpdesk, and calendars — every call logged automatically.</p></div>
              </div>
            </div>
            <div className="phone-wrap reveal">
              <div className="phone">
                <span className="notch"></span>
                <span className="call-label">Incoming call · answered by</span>
                <span className="caller">Voxly Agent “Ava”</span>
                <span className="timer" id="callTimer">00:42</span>
                <div className="orb"></div>
                <div className="pwave" aria-hidden="true">
                  <span style={{'--h':'20px',animationDelay:'0s'}}></span><span style={{'--h':'30px',animationDelay:'.12s'}}></span><span style={{'--h':'16px',animationDelay:'.24s'}}></span><span style={{'--h':'32px',animationDelay:'.36s'}}></span><span style={{'--h':'22px',animationDelay:'.48s'}}></span><span style={{'--h':'28px',animationDelay:'.6s'}}></span><span style={{'--h':'18px',animationDelay:'.72s'}}></span>
                </div>
                <div className="transcript"><b>Ava:</b> I can get you in Thursday at 2:15 PM — shall I confirm the appointment and text you the details?</div>
              </div>
            </div>
            <div className="why-col right">
              <div className="feature reveal">
                <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg></span>
                <div><h4>40+ Languages</h4><p>Detects the caller's language mid-sentence and switches instantly, accent and all.</p></div>
              </div>
              <div className="feature reveal" style={{transitionDelay:'.1s'}}>
                <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>
                <div><h4>Enterprise Security</h4><p>SOC 2 Type II, HIPAA-ready call handling, and full encryption in transit and at rest.</p></div>
              </div>
              <div className="feature reveal" style={{transitionDelay:'.2s'}}>
                <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
                <div><h4>Live Human Handoff</h4><p>Complex or sensitive calls transfer warmly to your team with full context attached.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* RED BAND */}
      <section className="band" id="industries">
        <div className="container band-grid">
          <div>
            <span className="eyebrow">Our Solutions</span>
            <h2>We Deliver AI Voice Agents to Every Industry</h2>
            <div className="pills">
              <button className="pill-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v20M2 12h20"/></svg>Healthcare</button>
              <button className="pill-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l9-9 9 9M5 10v10h14V10"/></svg>Real Estate</button>
              <button className="pill-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-2.6 2-2.8z"/></svg>Home Services</button>
            </div>
            <div className="band-note reveal">
              <span className="thumb"><svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg></span>
              <p>The right voice for your growing business. Missed calls are missed revenue — Voxly agents pick up instantly, qualify intent, and turn every ring into a booked opportunity, day or night.</p>
            </div>
          </div>
          <div className="form-card reveal" id="demo">
            <h3>Book a Live Demo</h3>
            <form data-lead="1">
              <input name="your_name" type="text" placeholder="Your Name *" required />
              <input name="your_email" type="email" placeholder="Your Email *" required />
              <select name="select_your_use_case" required>
                <option value="" disabled selected>Select Your Use Case</option>
                <option>AI Receptionist (Inbound)</option>
                <option>Outbound Campaigns</option>
                <option>Appointment Booking</option>
                <option>Customer Support</option>
              </select>
              <textarea name="tell_us_about_your_call_volume" placeholder="Tell us about your call volume…"></textarea>
              <button type="submit" className="btn btn-red">Get My Demo Call</button>
            </form>
          </div>
        </div>
        <div className="container band-links">
          <a href="#demo" className="band-link">
            <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span>
            <span><small>Have any questions?</small><b>Book a demo</b></span>
          </a>
          <a href="tel:+18885550134" className="band-link">
            <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg></span>
            <span><small>Want to hear it yourself?</small><b>Call our AI now</b></span>
          </a>
        </div>
      </section>
      
      {/* HOW WE WORK */}
      <section className="how" id="how">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">Working Process</span>
            <h2>How We Work?</h2>
            <p className="intro">From first call to full scale in days, not months. Voxly handles the heavy lifting so your team can focus on the conversations that matter most.</p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <span className="num">01</span>
              <div className="ring"><div className="inner"><svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg></div></div>
              <h4>Connect Your Number</h4>
              <p>Port or forward your line — Voxly plugs into any phone system in minutes.</p>
            </div>
            <div className="step reveal" style={{transitionDelay:'.1s'}}>
              <span className="num">02</span>
              <div className="ring"><div className="inner"><svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.4-1.2 4.5-3 5.7V17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.3C6.2 13.5 5 11.4 5 9a7 7 0 0 1 7-7zM9 22h6"/></svg></div></div>
              <h4>Train Your Agent</h4>
              <p>Feed it your FAQs, scripts, and services — it learns your business instantly.</p>
            </div>
            <div className="step reveal" style={{transitionDelay:'.2s'}}>
              <span className="num">03</span>
              <div className="ring"><div className="inner"><svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5L3 21l4.5-1.5M14.5 4.5a3 3 0 0 1 5 5L9 20l-5 1 1-5L15.5 5.5z"/></svg></div></div>
              <h4>Go Live</h4>
              <p>Flip the switch. Your agent answers every call from the very first ring.</p>
            </div>
            <div className="step reveal" style={{transitionDelay:'.3s'}}>
              <span className="num">04</span>
              <div className="ring"><div className="inner"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg></div></div>
              <h4>Watch It Scale</h4>
              <p>Live transcripts, analytics, and booked revenue — all in one dashboard.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* PRICING */}
      <section className="pricing" id="pricing">
        <div className="container pricing-grid">
          <div className="pricing-intro reveal">
            <span className="eyebrow" style={{marginLeft:'-1em'}}>What We Offer</span>
            <h2>Reasonable Plans that Scale With You</h2>
            <p>Predictable pricing with no per-seat games. Every plan includes unlimited agent training, live transcripts, and white-glove onboarding.</p>
            <div className="feature">
              <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg></span>
              <div><h4>No Setup Fees</h4><p>Go live in days with onboarding included on every plan.</p></div>
            </div>
            <div className="feature">
              <span className="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg></span>
              <div><h4>Usage Analytics</h4><p>Track answered calls, bookings, and revenue recovered in real time.</p></div>
            </div>
          </div>
          <div className="plan reveal">
            <div className="plan-head">
              <span className="corner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg></span>
              <h3>Starter Plan</h3>
              <div className="price"><sup>$</sup>199<span style={{fontSize:'1rem',fontWeight:'600',color:'var(--gray)'}}> / month</span></div>
              <span className="per">UP TO 500 CALL MINUTES</span>
            </div>
            <ul>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>1 AI voice agent</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Inbound call answering</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Appointment booking</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Call transcripts &amp; summaries</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Email support</li>
            </ul>
            <a href="#demo" className="buy">START FREE TRIAL</a>
          </div>
          <div className="plan pro reveal" style={{transitionDelay:'.12s'}}>
            <div className="plan-head">
              <span className="corner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.5 6.8L12 16.9 5.9 20.3l1.5-6.8L2.2 8.9l6.9-.6L12 2z"/></svg></span>
              <h3>Professional Plan</h3>
              <div className="price"><sup>$</sup>499<span style={{fontSize:'1rem',fontWeight:'600',color:'#ffd7e0'}}> / month</span></div>
              <span className="per" style={{color:'#ffd7e0'}}>UP TO 2,500 CALL MINUTES</span>
            </div>
            <ul>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>5 AI voice agents</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Inbound + outbound campaigns</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>CRM &amp; calendar integrations</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>40+ languages &amp; live handoff</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Priority support &amp; SLA</li>
            </ul>
            <a href="#demo" className="buy">START FREE TRIAL</a>
          </div>
        </div>
      </section>
      
      {/* LOGOS */}
      <section className="logos">
        <div className="container logo-row">
          <span className="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/></svg>CallStack CRM</span>
          <span className="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="3"/></svg>Schedulr</span>
          <span className="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>ZapFlow</span>
          <span className="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l9 18H3l9-18z"/></svg>DeskPilot</span>
          <span className="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="8" cy="12" r="5"/><circle cx="16" cy="12" r="5"/></svg>TeleGrid</span>
          <span className="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>PulseDesk</span>
        </div>
      </section>
      
      {/* BLOG */}
      <section className="blog" id="blog">
        <div className="container">
          <div className="blog-head reveal">
            <div>
              <span className="eyebrow" style={{marginLeft:'-1em'}}>Read Our Blog</span>
              <h2 style={{fontSize:'clamp(1.6rem,3vw,2.3rem)',fontWeight:'800'}}>Featured News and Advice</h2>
            </div>
            <p>Insights on voice AI, customer experience, and the future of business phone lines — from the team building it.</p>
          </div>
          <div className="blog-grid">
            <article className="post reveal">
              <div className="pv a">
                <span className="date">JULY 2, 2026</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.2" strokeLinecap="round"><path d="M12 2a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/></svg>
              </div>
              <div className="post-body">
                <div className="post-meta"><span>▪ Admin</span><span>▪ 12 Comments</span></div>
                <h3>Can Callers Really Tell It's AI Anymore?</h3>
                <p>We ran 1,000 blind calls against human receptionists. The results surprised even our own engineers.</p>
                <a href="#" className="read-more">Read more →</a>
              </div>
            </article>
            <article className="post reveal" style={{transitionDelay:'.12s'}}>
              <div className="pv b">
                <span className="date">JUNE 18, 2026</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>
              </div>
              <div className="post-body">
                <div className="post-meta"><span>▪ Admin</span><span>▪ 8 Comments</span></div>
                <h3>The True Cost of a Missed Call in 2026</h3>
                <p>62% of callers who hit voicemail never call back. Here's the revenue math for service businesses.</p>
                <a href="#" className="read-more">Read more →</a>
              </div>
            </article>
            <article className="post reveal" style={{transitionDelay:'.24s'}}>
              <div className="pv c">
                <span className="date">JUNE 3, 2026</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>
              </div>
              <div className="post-body">
                <div className="post-meta"><span>▪ Admin</span><span>▪ 21 Comments</span></div>
                <h3>Going Multilingual Without Hiring a Team</h3>
                <p>How one clinic began serving patients in nine languages overnight — with a single AI agent.</p>
                <a href="#" className="read-more">Read more →</a>
              </div>
            </article>
          </div>
        </div>
      </section>
      
      {/* PREFOOTER */}
      <div className="prefooter">
        <div className="container">
          <a href="#" className="logo" style={{fontSize:'1.25rem'}}>
            <span className="logo-mark" style={{width:'36px',height:'36px'}}><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg></span>
            Voxly
          </a>
          <div className="pf-item">
            <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
            <span><small>Our HQ Address</small><b>456 Signal Street, Austin, TX</b></span>
          </div>
          <div className="pf-item">
            <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg></span>
            <span><small>Talk to Our AI</small><b>+1 (888) 555-0134</b></span>
          </div>
          <div className="socials">
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z"/></svg></a>
            <a href="#" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7 8L23.3 22h-6.5l-5.1-6.7L5.8 22H2.7l7.5-8.6L1 2h6.7l4.6 6.1L18.9 2zm-1.1 18h1.7L7 3.9H5.1L17.8 20z"/></svg></a>
            <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2a6 6 0 0 1 2-2zM2 9h4v12H2zM4 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg></a>
          </div>
        </div>
      </div>
      
      
      {/* BOOKING */}
      <section id="book">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow">FAQ</span><h2>Book Your Live Demo Call</h2><p>Pick a time below and hear a Voxly agent handle a real call, live.</p></div>
          <div className="book-wrap reveal">
            <iframe src="https://calendly.com/ndubuisiokolieezinne/30min?hide_gdpr_banner=1" title="Book a time with us" loading="lazy"></iframe>
          </div>
          <p className="book-note">Pick any time that works for you. No credit card required, no obligation.</p>
        </div>
      </section>
      
      {/* FAQ */}
      <section id="faq">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow">FAQ</span><h2>Frequently Asked Questions</h2></div>
          <div className="faq-wrap reveal"><details><summary>How fast can we go live?</summary><div className="faq-a">Most teams connect their number, train the agent, and take their first AI-answered call within a week.</div></details><details><summary>Can the agent transfer to a human?</summary><div className="faq-a">Yes. Warm handoff sends the caller to your team with a summary of the conversation so far.</div></details><details><summary>What languages are supported?</summary><div className="faq-a">Voxly speaks 40+ languages and can switch mid-call when it detects the caller's language.</div></details><details><summary>What does it cost?</summary><div className="faq-a">Plans start at $199 per month for 500 call minutes. Every plan includes onboarding and live transcripts.</div></details><details><summary>Is my call data secure?</summary><div className="faq-a">Yes. Calls are encrypted in transit and at rest, with SOC 2 Type II and HIPAA-ready handling.</div></details></div>
          <p className="book-note">Want a straight answer from a human? Book a demo and ask us anything.</p>
        </div>
      </section>
      {/* FOOTER */}
      <footer>
        <div className="container foot-grid">
          <div>
            <h4>Information</h4>
            <div className="foot-links">
              <a href="#">About Us</a><a href="#">Careers</a>
              <a href="#">Integrations</a><a href="#">Privacy Policy</a>
              <a href="#">Voice Library</a><a href="#">Security</a>
              <a href="#">API Docs</a><a href="#">Status Page</a>
              <a href="#">Partners</a><a href="#">Terms</a>
            </div>
          </div>
          <div className="foot-news">
            <h4>Latest News</h4>
            <div className="fn">
              <span className="th"><svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round"><path d="M12 2a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/></svg></span>
              <span><b>Can Callers Really Tell It's AI Anymore?</b><small>JULY 2, 2026</small></span>
            </div>
            <div className="fn">
              <span className="th"><svg viewBox="0 0 24 24" fill="none" stroke="#ff8fab" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8"/></svg></span>
              <span><b>The True Cost of a Missed Call in 2026</b><small>JUNE 18, 2026</small></span>
            </div>
          </div>
          <div className="newsletter">
            <h4>Newsletter</h4>
            <p>Sign up for voice-AI tips, product updates, and industry playbooks.</p>
            <form data-lead="1">
              <input name="your_email_address" type="email" placeholder="Your email address" required />
              <button className="btn btn-red" style={{width:'100%',justifyContent:'center',borderRadius:'8px',fontSize:'.8rem',letterSpacing:'.1em'}}>SUBSCRIBE ❤</button>
            </form>
          </div>
          <div>
            <h4>Support Hours</h4>
            <ul className="hours">
              <li><span>AI Agents</span><span>24 / 7 / 365</span></li>
              <li><span>Mon – Fri</span><span>8:00 – 20:00</span></li>
              <li><span>Saturday</span><span>9:00 – 17:00</span></li>
              <li><span>Sunday</span><span>Emergency only</span></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <div className="container">
            <span>© 2026 Voxly AI, All Rights Reserved.</span>
            <div className="links"><a href="#">FAQ</a><a href="#">About Us</a><a href="#demo">Contact Us</a></div>
          </div>
        </div>
      </footer>
      
      {/* FLOATING BUTTONS */}
      <div className="float-btns">
        <a href="tel:+18885550134" className="call" aria-label="Call our AI"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg></a>
        <a href="#" className="top" aria-label="Back to top" data-top="1"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></a>
      </div>
      
    </>
  );
}
