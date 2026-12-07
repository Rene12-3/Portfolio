"use client";
import { useEffect, useState } from "react";
const R = ["Data science", "Machine learning", "Applied AI", "Data engineering"];
export default function Typer() {
  const [txt, setTxt] = useState(R.join(", "));
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let i = 0, j = 0, del = false, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = R[i]; setTxt(w.slice(0, j));
      if (!del && j === w.length) { del = true; t = setTimeout(tick, 1400); return; }
      if (del && j === 0) { del = false; i = (i + 1) % R.length; }
      j += del ? -1 : 1; t = setTimeout(tick, del ? 35 : 70);
    };
    tick(); return () => clearTimeout(t);
  }, []);
  return <div className="term" aria-hidden="true">&gt; {txt}|</div>;
}
