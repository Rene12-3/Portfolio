import Image from "next/image";
import Nav from "@/components/Nav";
import Typer from "@/components/Typer";
import MoreGrid from "@/components/MoreGrid";
import CopyEmail from "@/components/CopyEmail";
import { Cover, CardBody } from "@/components/ProjectCard";
import { site, projects, experience, awards, certificates, skills } from "@/content/data";

export default function Home() {
  const feat = projects.filter((p) => p.tier === "featured");
  const more = projects.filter((p) => p.tier !== "featured");
  return (
    <>
      <Nav />
      <main id="top">
        <div className="dots"><div className="wrap"><section className="hero">
          <div>
            <span className="badge">Open to machine learning and data science roles</span>
            <div className="intro">
              <Image src="/rene-face.jpg" alt="Portrait of Rene Bosire" width={112} height={112} priority />
              <div><h1>Rene Bosire</h1><p className="role">Data Scientist, Machine Learning and Applied AI<span>Nairobi, Kenya</span></p></div>
            </div>
            <p className="ht">Data you can trace.<br /><em>Machine learning that shows its limits.</em></p>
            <Typer />
            <p className="desc">I build data and machine-learning systems that show their evidence, and say plainly what they can’t tell you. I like owning the whole path, from messy source data and quality checks to a model or tool someone can use.</p>
            <ul className="chips" aria-label="Highlights">
              <li><b>35</b><span>automated tests passing in Uwazi Trace</span></li>
              <li><b>18,837</b><span>food-price records across 226 markets</span></li>
              <li><b>2</b><span>hackathon placings, 2025 and 2026</span></li>
            </ul>
            <p style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn" href="#projects">View projects</a><a className="btn o" href="#contact">Get in touch</a>
              {site.cv && <a className="btn o" href={site.cv} download>Download CV</a>}
            </p>
          </div>
          <div><article className="card"><Cover p={feat[0]} /><CardBody p={feat[0]} /></article></div>
        </section></div></div>

        <section className="sec" id="projects"><div className="wrap">
          <h2>Featured projects</h2>
          <p className="sub">Each project carries a plain label for what it is and what stage it is at.</p>
          <div className="feat">{feat.slice(1).map((p) => <article key={p.slug} className="card big"><Cover p={p} /><CardBody p={p} /></article>)}</div>
          <h2 style={{ marginTop: 64, fontSize: "1.9rem" }}>More projects</h2>
          <MoreGrid projects={more} />
        </div></section>

        <section className="sec" id="about" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}><div className="wrap">
          <h2>About</h2>
          <div className="ab" style={{ marginTop: 20 }}>
            <div>
              <p>I’m a data scientist in Nairobi, working on machine learning and applied AI for problems that matter locally: public money, food prices, farming and community health.</p>
              <p>I lead a university data science club, contribute to research on women’s land rights, and share data and AI ideas on TikTok. I’m studying for a BSc in Data Science at the Cooperative University of Kenya.</p>
            </div>
            <div className="pr">
              <div><h3>Evidence, not verdicts</h3><p>A result shows its data, its comparison and its uncertainty.</p></div>
              <div><h3>Compare like with like</h3><p>Context decides whether a number is unusual.</p></div>
              <div><h3>Show the blind spots</h3><p>What a result can’t see goes next to the result.</p></div>
            </div>
          </div>
        </div></section>

        <section className="sec" id="experience"><div className="wrap">
          <h2>Experience and leadership</h2>
          <div style={{ marginTop: 22 }}>{experience.map((e) => <div className="xr" key={e.role + e.org}><div className="d">{e.dates}</div><div><h3>{e.role}, {e.org}</h3><ul>{e.lines.map((l) => <li key={l}>{l}</li>)}</ul></div></div>)}</div>
        </div></section>

        <section className="sec" id="skills" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}><div className="wrap">
          <h2>Skills</h2><p className="sub">Grouped by what I use them for.</p>
          <div className="sk">{skills.map((g) => <div className="card" key={g.group}><h3>{g.group}</h3><ul>{g.items.map(([n, on]) => <li key={n} className={on ? "on" : ""}>{n}{on ? <span className="sr"> (shown in a public project)</span> : null}</li>)}</ul></div>)}</div>
          <p className="key">Highlighted skills are shown in a public project. The rest are working knowledge.</p>
        </div></section>

        <section className="sec" id="certs"><div className="wrap">
          <h2>Recognition and certifications</h2>
          <div className="g2" style={{ marginTop: 22 }}>
            {awards.map((a) => <div className="card" key={a.what + a.when}><div className="cc"><div className="cb">{a.when}</div><h3>{a.what}</h3><p>{a.where}</p></div></div>)}
            {certificates.map((c) => <div className="card" key={c.what}><div className="cc"><div className="cb">{c.when}</div><h3 style={{ fontSize: "1.2rem" }}>{c.what}</h3></div></div>)}
          </div>
        </div></section>

        <section className="sec ct dots" id="contact"><div className="wrap">
          <h2>Connect</h2>
          <p className="sub">I’m open to machine learning and data science roles, collaborations, research, consulting and innovation projects.</p>
          <p><a className="mail" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a href={`tel:${site.phoneTel}`}>{site.phone}</a></p>
          <div className="soc">
            <a className="btn o" href={site.links.linkedin} rel="noopener">LinkedIn</a>
            <a className="btn o" href={site.links.github} rel="noopener">GitHub</a>
            <a className="btn o" href={site.links.tiktok} rel="noopener">TikTok</a>
          </div>
          <p style={{ marginTop: 18 }}><CopyEmail email={site.email} /></p>
        </div></section>
      </main>
      <footer>&copy; {new Date().getFullYear()} {site.fullName}. Nairobi, Kenya.</footer>
    </>
  );
}
