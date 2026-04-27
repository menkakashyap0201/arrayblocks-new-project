"use client";

import "./globals.css";
import { useEffect } from "react";
import Footer from "../app/components/Footer";

export default function Home() {
  useEffect(() => {
    // ── FAQ toggle ──
    const toggleFAQ = (btn) => {
      const item = btn.closest(".faqItem");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faqItem.open").forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    };

    document.querySelectorAll(".faqQ").forEach((btn) =>
      btn.addEventListener("click", () => toggleFAQ(btn))
    );

    // ── Scroll reveal ──
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // ── Navbar shrink on scroll ──
    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (!nav) return;
      nav.style.padding = window.scrollY > 40 ? "12px 64px" : "18px 64px";
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="page">

      {/* ── Ambient Background ── */}
      <div className="ambient" />
      <div className="gridBg" />
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      {/* ══ NAVBAR ══ */}
      <nav className="navbar">
        <a href="#" className="logo">
          <div className="logoIcon">✦</div>
          <span className="logoText">Luminous Sanctuary</span>
        </a>
        <ul className="navLinks">
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#cta">Pricing</a></li>
        </ul>
        <div className="navCta">
          <button className="btnGhost">Sign in</button>
          <button className="btnPrimarySm">Get Started →</button>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section id="hero" className="hero">

        {/* Left */}
        <div className="heroLeft">
          <div className="badge">
            <span className="badgeDot" />
            <span className="badgeText">Next-Gen Smart Home Platform</span>
          </div>

          <h1 className="heroTitle">
            <span className="line1">Control Your</span>
            <span className="line2">Home, Smarter</span>
            <span className="line3">Than Ever</span>
          </h1>

          <p className="heroDesc">
            Experience the next generation of smart living with ambient controls
            and intuitive automation — designed for your lifestyle, anywhere, anytime.
          </p>

          <div className="heroCta">
            <a href="#cta" className="btnCta">
              Get Started Free
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#about" className="btnOutline">
              <span className="playIcon">▶</span>
              Watch Demo
            </a>
          </div>

          <div className="heroStats">
            <div className="stat">
              <div className="statNum">50K<span>+</span></div>
              <div className="statLbl">Active Homes</div>
            </div>
            <div className="stat">
              <div className="statNum">200<span>+</span></div>
              <div className="statLbl">Devices Supported</div>
            </div>
            <div className="stat">
              <div className="statNum">4.9<span>★</span></div>
              <div className="statLbl">App Store Rating</div>
            </div>
          </div>
        </div>

        {/* Right GIF */}
        <div className="heroRight">
          <div className="gifWrap">
            <div className="glowRing" />
            <div className="gifFrame">
              <img
                src="https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUybDhuNDRvNTA0djltMGMxNG4xOXZpemE4amk5OXU2amYyYzJxa21mbSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/NhWZxXB1zoMapS1jtN/source.gif"
                alt="Smart Home Automation"
                loading="eager"
              />
            </div>
            <div className="cardFloat card1">
              <div className="cLbl">Today's Usage</div>
              <div className="cVal">12.4 kWh</div>
              <div className="cSub">↓ 14% less than yesterday</div>
            </div>
            <div className="cardFloat card2">
              <div className="sTxt"><span className="sDot" /> System Optimal</div>
              <div className="sSub">All 6 devices active</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SOCIAL PROOF ══ */}
      <div className="socialStrip reveal">
        <div className="avatars">
          {["🧑", "👩", "🧔", "👨", "👩‍💼"].map((emoji, i) => (
            <div key={i} className="av">{emoji}</div>
          ))}
        </div>
        <p className="sTxt2">Trusted by <strong>50,000+ homeowners</strong> worldwide</p>
        <span className="stars">★★★★★</span>
        <span className="rt">4.9 / 5.0</span>
      </div>

      <div className="sectionDivider" />

      {/* ══ FEATURES ══ */}
      <section id="features" className="featuresSection">
        <div className="featHeader reveal">
          <span className="secTag">Everything You Need</span>
          <h2 className="secTitle">Control. Automate. Secure.</h2>
          <p className="secDesc">One platform to rule all your devices — intelligent, responsive, and beautifully simple.</p>
        </div>
        <div className="featGrid">
          {[
            { ico: "🌡️", name: "Climate Control",   desc: "AI-powered temperature management that learns your preferences and schedules for peak comfort." },
            { ico: "💡", name: "Smart Lighting",     desc: "Set the perfect mood with adaptive lighting scenes that adjust across every room automatically." },
            { ico: "🔒", name: "Security System",    desc: "Real-time alerts, motion detection, and remote lockout from your phone — always protected." },
            { ico: "⚡", name: "Energy Insights",    desc: "Live consumption tracking and predictive savings recommendations to reduce your bills." },
          ].map((f, i) => (
            <div key={i} className="featCard reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="featIco">{f.ico}</div>
              <div className="featName">{f.name}</div>
              <p className="featDesc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="sectionDivider" />

      {/* ══ ABOUT ══ */}
      <section id="about" className="aboutSection">
        <div className="aboutInner">

          {/* Image side */}
          <div className="aboutRight reveal">
            <div className="aboutImgWrap">
              <div className="aboutImgMain">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=640&auto=format&fit=crop&q=80"
                  alt="Smart Home Interior"
                />
              </div>
              <div className="aboutCardMini">
                <div className="statBig">98%</div>
                <div className="statLbl2">Customer Satisfaction</div>
              </div>
              <div className="aboutCardMini2">
                <div className="sTxt"><span className="sDot" /> Live Monitoring</div>
                <div className="sSub">Updated every 3 sec</div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="aboutLeft reveal">
            <span className="secTag">Why Luminous?</span>
            <h2 className="secTitle">Built for the Way<br />You Live Today</h2>
            <p className="secDesc">
              We believe your home should work for you — not the other way around.
              Luminous Sanctuary combines cutting-edge AI with seamless design to create
              a living experience that adapts in real time.
            </p>

            <div className="aboutList">
              {[
                { title: "Zero-configuration setup",  desc: "Connect all your devices in minutes with our guided onboarding — no technician required." },
                { title: "Adaptive AI routines",       desc: "The system learns your patterns and builds smart schedules that evolve with your lifestyle." },
                { title: "End-to-end encryption",      desc: "Military-grade security ensures your home data stays private and protected at all times." },
                { title: "Works with 200+ brands",     desc: "Seamlessly integrates with Alexa, Google Home, Apple HomeKit, and hundreds of IoT devices." },
              ].map((item, i) => (
                <div key={i} className="aboutItem">
                  <div className="aboutCheck">✓</div>
                  <div className="aboutItemTxt">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="sectionDivider" />

      {/* ══ TESTIMONIALS ══ */}
      <section id="testimonials" className="testiSection">
        <div className="testiHeader reveal">
          <span className="secTag">Social Proof</span>
          <h2 className="secTitle">Loved by Homeowners</h2>
          <p className="secDesc">Don't take our word for it — here's what people are saying about their Luminous experience.</p>
        </div>

        <div className="testiGrid">
          {/* Featured wide card */}
          <div className="testiFeatureCard reveal">
            <div className="tfcQuote">
              <p>"Switching to Luminous Sanctuary was the single best upgrade I made to my home. My energy bill dropped 31% in the first month, and I haven't touched a light switch since."</p>
              <div className="tfcStat">
                {[
                  { num: "31%",  lbl: "Energy Saved" },
                  { num: "6 mo", lbl: "Payback Period" },
                  { num: "★ 5.0",lbl: "Platform Rating" },
                ].map((s, i) => (
                  <div key={i} className="tfcS">
                    <div className="num">{s.num}</div>
                    <div className="lbl">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tfcImg">
              <img
                src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300&auto=format&fit=crop&q=80"
                alt="Smart home"
              />
            </div>
          </div>

          {/* Regular cards */}
          {[
            { emoji: "👩",  name: "Priya Sharma",   role: "Product Designer, Bangalore", text: "The automation routines are insanely smart. It figured out my morning schedule in a week and now everything just… happens. Coffee ready, lights perfect, temperature ideal." },
            { emoji: "🧔",  name: "Marcus Wei",     role: "Architect, Singapore",        text: "Setup took 20 minutes. The app is intuitive and the security system gives me peace of mind whether I'm at home or traveling abroad. Worth every penny." },
            { emoji: "👨",  name: "Arjun Mehta",    role: "Software Engineer, Mumbai",   text: "I was skeptical about smart home tech but Luminous made the whole experience effortless. Even my elderly parents figured it out in an afternoon." },
            { emoji: "👩‍💼", name: "Elena Kowalski", role: "Home Owner, Warsaw",          text: "The energy insights dashboard alone saved us thousands. We could see exactly which appliances were energy hogs and got instant recommendations." },
            { emoji: "🧑",  name: "Liam O'Brien",   role: "Freelancer, Dublin",          text: "Best tech investment I've made in years. The voice control works perfectly and integrates with every device I already owned. Zero friction, pure magic." },
          ].map((t, i) => (
            <div key={i} className="testiCard reveal" style={{ transitionDelay: `${(i + 1) * 0.05}s` }}>
              <div className="testiStars">★★★★★</div>
              <p className="testiText">"{t.text}"</p>
              <div className="testiAuthor">
                <div className="testiAv">{t.emoji}</div>
                <div>
                  <div className="testiName">{t.name}</div>
                  <div className="testiRole">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="sectionDivider" />

      {/* ══ CTA ══ */}
      <section id="cta" className="ctaSection">
        <div className="ctaInner reveal">
          <span className="secTag">Start Today</span>
          <h2 className="ctaTitle">Your Smarter Home<br />Starts Right Now</h2>
          <p className="ctaDesc">
            Join 50,000+ homeowners who've already transformed their living experience.
            Free 30-day trial, no credit card required.
          </p>
          <div className="ctaBtns">
            <a href="#" className="btnCta" style={{ fontSize: "16px", padding: "17px 36px" }}>
              Get Started Free
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#" className="btnOutline" style={{ fontSize: "16px", padding: "17px 36px" }}>
              Talk to Sales
            </a>
          </div>
          <div className="ctaFeatures">
            {["30-day free trial", "No credit card needed", "Cancel anytime", "24/7 support"].map((f, i) => (
              <div key={i} className="ctaFeatItem">
                <span className="dot" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sectionDivider" />

      {/* ══ FAQ ══ */}
      <section id="faq" className="faqSection">
        <div className="faqHeader reveal">
          <span className="secTag">Got Questions?</span>
          <h2 className="secTitle">Frequently Asked</h2>
          <p className="secDesc">Everything you need to know before making the switch to a smarter home.</p>
        </div>

        <div className="faqGrid">
          {[
            {
              q: "How easy is the initial setup?",
              a: "Setup takes under 20 minutes for most homes. Our app guides you step-by-step through connecting each device. No technician, no tools, no stress — just plug in, scan the QR code, and you're live.",
            },
            {
              q: "Which devices and brands are supported?",
              a: "We support 200+ brands including Philips Hue, Nest, Ring, Samsung SmartThings, and more. We're fully compatible with Amazon Alexa, Google Home, and Apple HomeKit ecosystems.",
            },
            {
              q: "Is my data private and secure?",
              a: "Absolutely. We use AES-256 encryption for all data at rest and TLS 1.3 for data in transit. Your home data is never sold to third parties. You own your data, always.",
            },
            {
              q: "Does it work if the internet is down?",
              a: "Yes! Luminous has a local-first architecture. Your routines and automations continue to run locally on your hub even without an internet connection. Only remote access requires connectivity.",
            },
            {
              q: "How does the AI learn my preferences?",
              a: "Our on-device AI observes your manual adjustments over 7–14 days, then begins suggesting and building routines. You approve each suggestion, so you stay in complete control.",
            },
            {
              q: "What happens after the free trial ends?",
              a: "After 30 days you can choose a plan — Starter (free forever), Pro ($9/mo), or Family ($19/mo). We'll send a reminder 7 days before, and you can cancel anytime with one click.",
            },
          ].map((item, i) => (
            <div key={i} className="faqItem reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
              <button className="faqQ">
                {item.q}
                <span className="faqIcon">+</span>
              </button>
              <div className="faqA">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <Footer />

    </div>
  );
}