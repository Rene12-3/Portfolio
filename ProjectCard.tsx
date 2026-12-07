import Image from "next/image";
import Link from "next/link";
import Flow from "./Flow";
import { covers, type Project } from "@/content/data";

export function Cover({ p }: { p: Project }) {
  if (p.slug === "uwazi-trace") return <div className="cover"><Image src="/projects/uwazi/04-award-review.webp" alt="Uwazi Trace award review screen" width={1400} height={984} sizes="(max-width:960px) 100vw, 560px" /></div>;
  if (p.slug === "haraka-med") return <div className="cover"><Image src="/projects/haraka/cover.webp" alt="Four screens of the Haraka MED app" width={1400} height={512} sizes="(max-width:960px) 100vw, 560px" /></div>;
  const s = covers[p.slug];
  return s ? <div className="cover"><Flow steps={s} /></div> : null;
}

export function CardBody({ p, prefix = "" }: { p: Project; prefix?: string }) {
  return (
    <div className="cc">
      <div className="cb">{prefix}{p.category}</div>
      <h3>{p.case ? <Link href={`/work/${p.slug}`}>{p.title}</Link> : p.title}</h3>
      <span className={`st${p.verified ? " ok" : ""}`}>{p.status}</span>
      <p>{p.summary}</p>
      <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="act">
        {p.case && <Link className="btn" href={`/work/${p.slug}`}>Read the case study</Link>}
        {p.demo && <a className="btn o" href={p.demo} rel="noopener">Live demo</a>}
        {p.code && <a className="btn o" href={p.code} rel="noopener">Code</a>}
      </div>
    </div>
  );
}
