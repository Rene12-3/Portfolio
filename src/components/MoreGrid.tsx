"use client";
import { useState } from "react";
import { CardBody } from "./ProjectCard";
import type { Project } from "@/content/data";

export default function MoreGrid({ projects }: { projects: Project[] }) {
  const cats = Array.from(new Set(projects.map((p) => p.category)));
  const [cat, setCat] = useState("All");
  return (
    <>
      <div className="fl" role="group" aria-label="Filter projects by category" style={{ marginTop: 18 }}>
        {["All", ...cats].map((c) => <button key={c} className="f" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="g2">
        {projects.filter((p) => cat === "All" || p.category === cat).map((p) => (
          <article key={p.slug} className="card"><CardBody p={p} prefix={p.tier === "progress" ? "In development, " : ""} /></article>
        ))}
      </div>
    </>
  );
}
