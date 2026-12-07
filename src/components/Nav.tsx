import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
export default function Nav() {
  const L = ([["Projects", "projects", 1], ["About", "about", 0], ["Experience", "experience", 0], ["Skills", "skills", 0], ["Recognition", "certs", 0], ["Connect", "contact", 1]] as [string, string, number][]);
  return (
    <header className="nav">
      <Link className="brand" href="/">Rene Bosire</Link>
      <nav aria-label="Main" style={{ display: "contents" }}>{L.map(([n, id, k]) => <Link key={id} className={`l${k ? " k" : ""}`} href={`/#${id}`}>{n}</Link>)}</nav>
      <ThemeToggle />
    </header>
  );
}
