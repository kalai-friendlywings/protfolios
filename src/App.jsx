import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Contact"];

const SKILLS = {
  "Programming Languages": ["Python", "HTML", "CSS", "PHP"],
  Frontend: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React.js"],
  Backend: ["Python (Django)", "PHP"],
  Database: ["SQL", "MySQL", "PostgreSQL"],
  Tools: ["XAMPP", "Django Framework", "Git"],
};

const SOFT_SKILLS = [
  "Creativity",
  "Teamwork & Collaboration",
  "Communication",
  "Problem-Solving",
  "Time Management",
  "Critical Thinking",
];

const PROJECTS = [
  {
    title: "E-Commerce Dashboard",
    company: "Techvolt Software, Coimbatore",
    color: "#00f0a0",
    icon: "🛒",
    tags: ["React.js", "Django", "PostgreSQL", "REST API"],
    points: [
      "Built a modern, fully responsive E-Commerce Admin Dashboard.",
      "Developed backend using Django & integrated with a mock RESTful API.",
      "Managed data efficiently using PostgreSQL database.",
      "Implemented product management, order tracking, and analytics.",
    ],
  },
  {
    title: "Personal Portfolio Website",
    company: "Self Project",
    color: "#a78bfa",
    icon: "🌐",
    tags: ["HTML5", "CSS3", "JavaScript"],
    points: [
      "Developed a fully responsive personal portfolio website.",
      "Implemented smooth navigation and interactive UI elements.",
      "Showcased academic projects, technical skills, and personal details.",
      "Focused on clean, maintainable code and professional online presence.",
    ],
  },
  {
    title: "Billing Software",
    company: "Self Project",
    color: "#f97316",
    icon: "🧾",
    tags: ["Bootstrap", "PHP", "MySQL", "XAMPP"],
    points: [
      "Designed a complete Billing and Invoice Management System.",
      "Created an intuitive and responsive UI with Bootstrap.",
      "Implemented backend using PHP with MySQL on XAMPP.",
      "Features: invoice generation, product & customer management, sales reports.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Application (MCA)",
    school: "Excel Engineering College",
    year: "2022 – 2024",
    cgpa: "72%",
    icon: "🎓",
  },
  {
    degree: "Bachelor of Information Technology (BSc-IT)",
    school: "Syed Ammal Arts And Science College",
    year: "2018 – 2021",
    cgpa: "72%",
    icon: "📚",
  },
  {
    degree: "HSC",
    school: "SVV Matriculation Higher Secondary School",
    year: "2016 – 2018",
    cgpa: "76%",
    icon: "🏫",
  },
  {
    degree: "SSLC",
    school: "SVV Matriculation Higher Secondary School",
    year: "2015 – 2016",
    cgpa: "77%",
    icon: "📝",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Section({ id, children, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <section
      id={id}
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        padding: "80px 0",
      }}
    >
      {children}
    </section>
  );
}

function SectionTitle({ children, accent = "#00f0a0" }) {
  return (
    <div style={{ marginBottom: 48, textAlign: "center" }}>
      <h2 style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: "clamp(2rem, 4vw, 3rem)",
        fontWeight: 800,
        color: "#f1f5f9",
        letterSpacing: "-1px",
        margin: 0,
      }}>
        {children}
      </h2>
      <div style={{
        width: 56, height: 4, background: accent,
        margin: "14px auto 0", borderRadius: 9
      }} />
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const roles = ["React Developer", "Django Developer", "Full Stack Enthusiast", "MCA Graduate"];
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const dirRef = useRef(1);

  // Typing animation
  useEffect(() => {
    const interval = setInterval(() => {
      const word = roles[roleRef.current];
      if (dirRef.current === 1) {
        charRef.current++;
        if (charRef.current > word.length) { dirRef.current = -1; return; }
      } else {
        charRef.current--;
        if (charRef.current < 0) {
          dirRef.current = 1;
          roleRef.current = (roleRef.current + 1) % roles.length;
          charRef.current = 0;
          return;
        }
      }
      setTyped(word.slice(0, charRef.current));
    }, 90);
    return () => clearInterval(interval);
  }, []);

  // Scroll spy
  useEffect(() => {
    const handler = () => {
      const sections = NAV_LINKS.map(n => document.getElementById(n.toLowerCase()));
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && window.scrollY >= sections[i].offsetTop - 120) {
          setActive(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleForm = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #050c18; color: #cbd5e1; font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #050c18; }
        ::-webkit-scrollbar-thumb { background: #00f0a0; border-radius: 3px; }
        .container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
        .nav-link { cursor: pointer; font-family: 'DM Mono', monospace; font-size: 0.82rem; letter-spacing: 1.5px; text-transform: uppercase; color: #94a3b8; transition: color 0.2s; background: none; border: none; padding: 6px 0; }
        .nav-link:hover, .nav-link.active { color: #00f0a0; }
        .btn-primary { background: #00f0a0; color: #050c18; font-family: 'Syne', sans-serif; font-weight: 700; border: none; padding: 14px 34px; border-radius: 6px; cursor: pointer; font-size: 1rem; letter-spacing: 0.5px; transition: transform 0.18s, box-shadow 0.18s; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px #00f0a040; }
        .btn-outline { background: transparent; color: #00f0a0; font-family: 'Syne', sans-serif; font-weight: 700; border: 2px solid #00f0a0; padding: 12px 30px; border-radius: 6px; cursor: pointer; font-size: 1rem; transition: background 0.18s, color 0.18s; }
        .btn-outline:hover { background: #00f0a015; }
        .tag { background: #0f2236; color: #00f0a0; font-family: 'DM Mono', monospace; font-size: 0.72rem; padding: 4px 11px; border-radius: 20px; letter-spacing: 0.8px; border: 1px solid #00f0a030; }
        .card { background: #0d1f33; border: 1px solid #1e3a5f; border-radius: 14px; transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s; }
        .card:hover { border-color: #00f0a060; transform: translateY(-4px); box-shadow: 0 12px 40px #00f0a015; }
        input, textarea { background: #0d1f33; border: 1.5px solid #1e3a5f; color: #e2e8f0; font-family: 'DM Sans', sans-serif; font-size: 1rem; padding: 13px 16px; border-radius: 8px; width: 100%; outline: none; transition: border-color 0.2s; }
        input:focus, textarea:focus { border-color: #00f0a0; }
        input::placeholder, textarea::placeholder { color: #475569; }
        .skill-bar-bg { background: #1e3a5f; border-radius: 4px; height: 6px; overflow: hidden; }
        .skill-bar-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, #00f0a0, #00c9d4); }
        @media (max-width: 700px) {
          .hero-flex { flex-direction: column !important; text-align: center; }
          .hero-img { margin: 0 auto 24px !important; }
          .proj-grid { grid-template-columns: 1fr !important; }
          .edu-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(5,12,24,0.92)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid #1e3a5f",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#00f0a0", letterSpacing: "-0.5px" }}>
            KM<span style={{ color: "#f1f5f9" }}>.</span>
          </span>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="nav-desktop">
            {NAV_LINKS.map(n => (
              <button key={n} className={`nav-link${active === n ? " active" : ""}`} onClick={() => scrollTo(n)}>{n}</button>
            ))}
            <button className="btn-primary" style={{ padding: "9px 22px", fontSize: "0.85rem" }} onClick={() => scrollTo("Contact")}>Hire Me</button>
          </div>
          <button onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: "none", color: "#00f0a0", fontSize: "1.5rem", cursor: "pointer", display: "none" }} id="hamburger">☰</button>
        </div>
        {menuOpen && (
          <div style={{ background: "#0d1f33", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid #1e3a5f" }}>
            {NAV_LINKS.map(n => (
              <button key={n} className={`nav-link${active === n ? " active" : ""}`} onClick={() => scrollTo(n)} style={{ textAlign: "left" }}>{n}</button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <div id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, position: "relative", overflow: "hidden" }}>
        {/* BG grid */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "linear-gradient(#1e3a5f18 1px, transparent 1px), linear-gradient(90deg, #1e3a5f18 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }} />
        <div style={{
          position: "absolute", top: "15%", right: "5%", width: 420, height: 420,
          background: "radial-gradient(circle, #00f0a022, transparent 70%)", zIndex: 0,
        }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-flex" style={{ display: "flex", alignItems: "center", gap: 56 }}>
            {/* Avatar */}
            <div className="hero-img" style={{ flexShrink: 0 }}>
              <div style={{
                width: 190, height: 190, borderRadius: "50%",
                background: "linear-gradient(135deg, #00f0a0 0%, #0ea5e9 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "5rem", boxShadow: "0 0 60px #00f0a040",
                border: "4px solid #00f0a060",
              }}>👨‍💻</div>
            </div>
            {/* Text */}
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: "'DM Mono', monospace", color: "#00f0a0", fontSize: "0.85rem", letterSpacing: "2px", marginBottom: 12 }}>
                {"// Hello, World! I'm"}
              </p>
              <h1 style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.4rem, 5vw, 4rem)",
                lineHeight: 1.1, color: "#f1f5f9", letterSpacing: "-2px", marginBottom: 14,
              }}>
                Kalaiyarasan<br /><span style={{ color: "#00f0a0" }}>M.</span>
              </h1>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.15rem", color: "#94a3b8", marginBottom: 20, minHeight: 32 }}>
                <span style={{ color: "#a78bfa" }}>{"<"}</span>
                <span style={{ color: "#f1f5f9" }}>{typed}</span>
                <span style={{ color: "#00f0a0", animation: "blink 1s step-end infinite" }}>|</span>
                <span style={{ color: "#a78bfa" }}>{" />"}</span>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 520, marginBottom: 30 }}>
                Detail-oriented <strong style={{ color: "#e2e8f0" }}>MCA Graduate</strong> with expertise in software development, testing methodologies, and database management. Skilled in React.js, Django, PHP, and SQL.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => scrollTo("Projects")}>View My Work</button>
                <button className="btn-outline" onClick={() => scrollTo("Contact")}>Get In Touch</button>
              </div>
              <div style={{ display: "flex", gap: 20, marginTop: 28, flexWrap: "wrap" }}>
                {[
                  { icon: "📧", val: "kalaiyarasan966@gmail.com" },
                  { icon: "📱", val: "9750434580" },
                  { icon: "📍", val: "Ramanathapuram, TN" },
                ].map(i => (
                  <span key={i.val} style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", color: "#64748b", display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{i.icon}</span>{i.val}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SKILLS */}
      <Section id="skills">
        <div className="container">
          <SectionTitle accent="#a78bfa">Technical Arsenal</SectionTitle>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, marginBottom: 40 }}>
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} className="card" style={{ padding: "28px 30px" }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#a78bfa", fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 18 }}>{cat}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {items.map(s => (
                    <span key={s} style={{
                      background: "#0f2236", color: "#e2e8f0",
                      fontFamily: "'DM Mono', monospace", fontSize: "0.78rem",
                      padding: "6px 14px", borderRadius: 6,
                      border: "1px solid #1e3a5f",
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: "28px 30px" }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#f97316", fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 20 }}>Soft Skills</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {SOFT_SKILLS.map(s => (
                <span key={s} style={{
                  background: "#1a0f00", color: "#f97316",
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.88rem",
                  padding: "8px 18px", borderRadius: 30,
                  border: "1px solid #f9731630",
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" style={{ background: "#080f1e" }}>
        <div className="container">
          <SectionTitle accent="#f97316">Featured Projects</SectionTitle>
          <div className="proj-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {PROJECTS.map((p, i) => (
              <div key={i} className="card" style={{ padding: "30px 28px", position: "relative", overflow: "hidden" }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 4,
                  background: `linear-gradient(90deg, ${p.color}, transparent)`,
                }} />
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <span style={{
                    fontSize: "1.8rem", width: 50, height: 50, borderRadius: 12,
                    background: "#0f2236", display: "flex", alignItems: "center", justifyContent: "center",
                  }}>{p.icon}</span>
                  <div>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#f1f5f9", fontSize: "1.05rem" }}>{p.title}</h3>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: p.color, marginTop: 2 }}>{p.company}</p>
                  </div>
                </div>
                <ul style={{ listStyle: "none", marginBottom: 20 }}>
                  {p.points.map((pt, j) => (
                    <li key={j} style={{ display: "flex", gap: 8, marginBottom: 8, color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.5 }}>
                      <span style={{ color: p.color, flexShrink: 0, marginTop: 1 }}>▸</span>{pt}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {p.tags.map(t => (
                    <span key={t} className="tag" style={{ color: p.color, borderColor: `${p.color}30`, background: `${p.color}10` }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* EDUCATION */}
      <Section id="education">
        <div className="container">
          <SectionTitle accent="#0ea5e9">Education</SectionTitle>
          <div className="edu-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 22 }}>
            {EDUCATION.map((e, i) => (
              <div key={i} className="card" style={{ padding: "26px 28px", display: "flex", gap: 18, alignItems: "flex-start" }}>
                <span style={{
                  fontSize: "1.7rem", width: 48, height: 48, borderRadius: 10,
                  background: "#0f2236", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>{e.icon}</span>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#f1f5f9", fontSize: "1rem", marginBottom: 4 }}>{e.degree}</h3>
                  <p style={{ color: "#0ea5e9", fontFamily: "'DM Mono', monospace", fontSize: "0.78rem", marginBottom: 8 }}>{e.school}</p>
                  <div style={{ display: "flex", gap: 14 }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.78rem", color: "#64748b" }}>📅 {e.year}</span>
                    <span style={{
                      fontFamily: "'Syne', sans-serif", fontWeight: 700,
                      background: "#0f2236", color: "#0ea5e9", padding: "2px 10px",
                      borderRadius: 20, fontSize: "0.78rem", border: "1px solid #0ea5e930"
                    }}>CGPA: {e.cgpa}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact">
        <div className="container">
          <SectionTitle accent="#00f0a0">Let's Connect</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40, alignItems: "start" }}>
            <div>
              <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: 32 }}>
                I'm currently open to new opportunities. Whether you have a project in mind or just want to chat — my inbox is always open!
              </p>
              {[
                { icon: "📧", label: "Email", val: "kalaiyarasan966@gmail.com" },
                { icon: "📱", label: "Phone", val: "9750434580" },
                { icon: "🔗", label: "LinkedIn", val: "linkedin.com/in/kalaiyarasan2024" },
                { icon: "📍", label: "Location", val: "Ramanathapuram, Tamil Nadu" },
                { icon: "🗣️", label: "Languages", val: "Tamil & English" },
              ].map(i => (
                <div key={i.label} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "center" }}>
                  <span style={{
                    width: 42, height: 42, borderRadius: 10, background: "#0d1f33",
                    border: "1px solid #1e3a5f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0,
                  }}>{i.icon}</span>
                  <div>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "#00f0a0", letterSpacing: "1px", textTransform: "uppercase" }}>{i.label}</p>
                    <p style={{ color: "#cbd5e1", fontSize: "0.95rem" }}>{i.val}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleForm} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", color: "#64748b", letterSpacing: "1px", display: "block", marginBottom: 8 }}>NAME</label>
                  <input required placeholder="Your name" value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", color: "#64748b", letterSpacing: "1px", display: "block", marginBottom: 8 }}>EMAIL</label>
                  <input required type="email" placeholder="your@email.com" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <div>
                <label style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", color: "#64748b", letterSpacing: "1px", display: "block", marginBottom: 8 }}>MESSAGE</label>
                <textarea required rows={5} placeholder="Tell me about your project..." value={formData.message} onChange={e => setFormData(f => ({ ...f, message: e.target.value }))} style={{ resize: "vertical" }} />
              </div>
              <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                {sent ? "✅ Message Sent!" : "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid #1e3a5f", padding: "28px 0",
        textAlign: "center", color: "#475569",
        fontFamily: "'DM Mono', monospace", fontSize: "0.8rem",
      }}>
        <div className="container">
          <p>Designed & Built by <span style={{ color: "#00f0a0", fontWeight: 700 }}>Kalaiyarasan M.</span> — 2026</p>
          <p style={{ marginTop: 6, fontSize: "0.72rem" }}>React.js · Django · PostgreSQL · PHP · MySQL</p>
        </div>
      </footer>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @media (max-width: 700px) {
          #hamburger { display: block !important; }
          .nav-desktop { display: none !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .edu-grid { grid-template-columns: 1fr !important; }
          #contact > div > .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
