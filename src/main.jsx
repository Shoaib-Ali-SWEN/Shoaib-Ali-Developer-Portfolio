import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
const projects = [
  [
    "AgentX AI",
    "I built an embeddable chat widget that answers questions from a business’s product catalog. The Express API saves conversations and leads in MongoDB so a sales team can follow up.",
    "React · Express · MongoDB · Groq",
    "https://agent-x-r3pt.vercel.app/",
  ],
  [
    "LuxuryWatches",
    "E-commerce with filtering, cart and protected user features.",
    "React · Node · MongoDB",
  ],
  [
    "Authentication & Cart",
    "JWT authentication and REST cart operations.",
    "Express · Mongoose · bcrypt",
  ],
  [
    "Inventory Dashboard",
    "Product search, dynamic routing and analytics.",
    "React · Chart.js",
  ],
  [
    "Weather Website",
    "City search, geolocation and live weather.",
    "React · OpenWeather",
    "https://github.com/Shoaib-Ali-SWEN/Weatherwebsite",
  ],
  [
    "REST CRUD API",
    "REST endpoints for creating, reading, updating and deleting records.",
    "Node · Express · Postman",
  ],
];
function App() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    setStatus("");
    setBusy(true);
    const form = e.currentTarget;
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.message);
      setStatus("Message sent. Thank you!");
      form.reset();
    } catch (e) {
      setStatus(
        "Unable to send. Please email me directly using the link above.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <header>
        <a className="brand" href="#home">
          <span className="logo-mark">SA</span> Shoaib Ali
          <span className="dot">.</span>
        </a>
        <nav>
          {["Home", "About", "Projects", "Skills", "Contact"].map((x) => (
            <a key={x} href={"#" + x.toLowerCase()}>
              {x}
            </a>
          ))}
        </nav>
        <a className="outline" href="#contact">
          Let’s talk ↗
        </a>
      </header>
      <main>
        <div className="ambient" aria-hidden="true" />
        <section id="home" className="hero">
          <div>
            <p className="eyebrow">
              <span className="signal" /> AVAILABLE FOR OPPORTUNITIES
            </p>
            <h1>
              Shoaib Ali<span className="dot">.</span>
            </h1>
            <h2 className="role">
              Full-stack developer.
              <br />
              <em>AI applications.</em>
            </h2>
            <p>
              I build React interfaces and Node.js APIs. My latest project,
              AgentX, turns customer chats into sales leads.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects ↓
              </a>
              <a className="outline" href="https://github.com/Shoaib-Ali-SWEN">
                GitHub ↗
              </a>
            </div>
          </div>
          <div className="visual">
            <div className="portrait hero-photo">
              <img
                src="/photos/hero.jpg"
                alt="Shoaib Ali"
                onError={(e) => (e.currentTarget.hidden = true)}
              />
              <span className="photo-label">Rahim Yar Khan, Pakistan</span>
            </div>
          </div>
        </section>
        <div className="tech-strip">
          {[
            "REACT",
            "NODE.JS",
            "MONGODB",
            "EXPRESS",
            "GENERATIVE AI",
            "GIT",
          ].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <section id="about">
          <p className="eyebrow">01 / ABOUT</p>
          <h2>
            Behind the code<span className="dot">.</span>
          </h2>
          <div className="split">
            <div>
              <p>
                At EBL Pakistan, I learned to ask customers what they needed
                before suggesting a solution. I brought that approach to AgentX,
                where a chat starts with a product question and can lead to a
                follow-up.
              </p>
              <p>
                Final-year Bachelor of Software Engineering student at Khawaja
                Fareed University of Engineering and Information Technology
                (KFUEIT).
              </p>
              <h3>Professional experience</h3>
              <div className="experience">
                <span className="eyebrow">INTERNSHIP</span>
                <h3>MERN Stack Developer Intern</h3>
                <p>VirtuNetz</p>
                <p>Rahim Yar Khan, Pakistan</p>
              </div>
              <p>
                Frontend Developer / Sales Representative — EBL Pakistan,
                approximately 1.5 years. Client communication, requirement
                analysis and problem solving.
              </p>
            </div>
            <div className="portrait small">
              <img
                src="/photos/Confident%20Navy%20Suit%20Portrait%20(1).png"
                loading="lazy"
                alt="Shoaib Ali in a navy suit"
                onError={(e) => (e.currentTarget.hidden = true)}
              />
            </div>
          </div>
        </section>
        <section id="projects">
          <p className="eyebrow">02 / SELECTED WORK</p>
          <h2>
            Selected work<span className="dot">.</span>
          </h2>
          <div className="grid project-grid">
            {projects.map(([name, desc, stack, url], i) => (
              <article
                className={i === 0 ? "featured project" : "project"}
                key={name}
              >
                <span className="eyebrow">
                  {
                    [
                      "Featured / AI sales assistant",
                      "E-commerce",
                      "Backend",
                      "Analytics",
                      "Web app",
                      "Backend",
                    ][i]
                  }
                </span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <small>{stack}</small>
                {url && (
                  <a href={url}>{i === 0 ? "Live demo ↗" : "Source code ↗"}</a>
                )}
                {i === 0 && (
                  <aside aria-label="Example AgentX conversation">
                    <b>AgentX · Example chat</b>
                    <p>How much does a website cost?</p>
                    <p>
                      Our starter package is $500. It includes responsive design
                      and mobile support.
                    </p>
                    <small>✓ Lead saved for follow-up</small>
                  </aside>
                )}
              </article>
            ))}
          </div>
        </section>
        <section id="skills">
          <p className="eyebrow">03 / TOOLKIT</p>
          <h2>
            My technical toolkit<span className="dot">.</span>
          </h2>
          <div>
            <div className="grid skills">
              {[
                [
                  "Frontend",
                  "React, JavaScript, Tailwind CSS, React Router, Axios",
                ],
                [
                  "Backend",
                  "Node.js, Express, MongoDB, Mongoose, JWT, REST APIs",
                ],
                ["AI", "Generative AI, LLM applications, AI agent concepts"],
                ["Tools", "Git, GitHub, Postman, Vite, VS Code"],
              ].map(([a, b]) => (
                <article key={a}>
                  <h3>{a}</h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact">
          <p className="eyebrow">04 / CONTACT</p>
          <h2>Let's build something together.</h2>
          <div className="split">
            <div>
              <p>Open to developer opportunities and project collaborations.</p>
              <a href="mailto:shoaibkhab1063@gmail.com">
                shoaibkhab1063@gmail.com
              </a>
              <p>
                <a href="https://linkedin.com/in/shoaib-ali-754bbb3b5">
                  LinkedIn ↗
                </a>
              </p>
            </div>
            <form onSubmit={send}>
              <label>
                Name
                <input
                  autoComplete="name"
                  name="name"
                  required
                  maxLength="100"
                />
              </label>
              <label>
                Email
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  required
                  maxLength="254"
                />
              </label>
              <label>
                Message
                <textarea name="message" required maxLength="3000" rows="5" />
              </label>
              <button className="primary" disabled={busy}>
                {busy ? "Sending…" : "Send message"}
              </button>
              <p role="status">{status}</p>
            </form>
          </div>
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} Shoaib Ali ·{" "}
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
