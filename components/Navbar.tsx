export default function Navbar() {
  return (
    <nav className="flex items-center justify-between">
      <span className="text-sm font-medium uppercase tracking-[0.25em]">
        Reverie
      </span>

      <a
        href="#projects"
        className="text-sm text-white/60 transition hover:text-white"
      >
        Projects
      </a>
    </nav>
  );
}