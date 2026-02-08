import { portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-white/60 text-sm">
        <div>© {new Date().getFullYear()} {portfolio.name}</div>
        <div className="flex gap-4">
          <a className="hover:text-white" href={portfolio.contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="hover:text-white" href={portfolio.contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
