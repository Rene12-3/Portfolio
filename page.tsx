import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { projects } from "@/content/data";

const withCase = projects.filter((p) => p.case);
export const dynamicParams = false;
export function generateStaticParams() { return withCase.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = withCase.find((x) => x.slug === params.slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = withCase.find((x) => x.slug === params.slug);
  if (!p || !p.case) notFound();
  const c = p.case;
  return (
    <>
      <Nav />
      <main id="top" className="wrap sec case">
        <Link href="/#projects">Back to projects</Link>
        <h1>{p.title}</h1>
        <p className="sub" style={{ maxWidth: "56ch" }}>{p.summary}</p>
        <span className={`st${p.verified ? " ok" : ""}`}>{p.status}</span>
        <p className="sub" style={{ marginTop: 14 }}>Role: {c.role}. Stack: {p.tags.join(", ")}. {p.code && <a href={p.code} rel="noopener">Code on GitHub</a>}{p.demo && <> <a href={p.demo} rel="noopener">Live demo</a></>}</p>
        <div className="cs">
          <div>
            {c.sections.map((s) => <section key={s.h}><h2>{s.h}</h2>{s.p.map((t) => <p key={t}>{t}</p>)}</section>)}
            <div className={c.phones ? "phones" : undefined}>{c.gallery.map((g) => <figure key={g.src}><Image src={g.src} alt={g.alt} width={g.w ?? 1400} height={g.h ?? 984} sizes={c.phones ? "(max-width:900px) 50vw, 220px" : "(max-width:900px) 100vw, 760px"} /><figcaption>{g.cap}</figcaption></figure>)}</div>
          </div>
          <aside aria-label="What this shows and what it cannot tell you">
            <div className="nt"><h2>What this shows</h2><ul>{c.shows.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="nt no"><h2>What it can’t tell you</h2><ul>{c.cannot.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </aside>
        </div>
      </main>
    </>
  );
}
