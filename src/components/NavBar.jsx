import { useEffect, useState } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${scrolled ? "bg-black/80 backdrop-blur border-b border-white/10" : "bg-transparent"}`}
    >
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <div
          onClick={() => scrollTo("home")}
          className="font-semibold tracking-wide cursor-pointer text-white"
        >
          &lt;suneela /&gt;
        </div>

        <nav className="flex items-center gap-6 text-sm text-white/80">
          <button onClick={() => scrollTo("home")} className="hover:text-white transition">
            Home
          </button>
          <button onClick={() => scrollTo("project")} className="hover:text-white transition">
            Projects
          </button>
          <button onClick={() => scrollTo("about")} className="hover:text-white transition">
            About
          </button>
          <button onClick={() => scrollTo("contact")} className="hover:text-white transition">
            Contact
          </button>

          {/* RESUME */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 rounded-lg border border-white/20 text-white/90 hover:border-blue-500 hover:bg-white/40 hover:text-white transition"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
