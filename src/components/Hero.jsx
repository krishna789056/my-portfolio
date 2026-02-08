import { portfolio } from "../data/portfolio";
import profileImg from "../assets/p.jpg";
import TypeWrite from "./TypeWrite";
import RotatingText from "./RotatingText";



export default function Hero() {
  const { hero, name } = portfolio;

  return (
    <>
    <section id="home" className="pt-24"> </section>
    <section id="home" className="mx-auto max-w-5xl px-4 pt-16 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* LEFT */}
        <div>
          <p className="text-blue-500 mb-2">Home</p>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight text-blue-100">
            {hero.headline || `Hi, I'm ${name}`}
          </h1>
             <TypeWrite/>
          <p className="mt-4 text-white/70 leading-relaxed max-w-xl">
          <RotatingText
  texts={[
    "Projects focus on clean API design, solid data architecture, and practical UI.",
    "Full-stack Java developer specializing in Spring Boot and React-based systems.",
    "Experienced in building reliable, scalable web applications end to end.",
  ]}
/>
            {hero.sub}
          </p>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-4 py-2 rounded-xl border border-white/20 text-white/80 hover:text-blue-500 hover:border-blue-500 hover:bg-white/5 transition40"
            >
              {hero.primaryCta}
            </button>

            
          </div>
        </div>

        {/* RIGHT (PROFILE IMAGE) */}
        <div className="flex justify-center md:justify-end">
          <div className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border border-white/10 bg-white/5">
            <img src={profileImg} alt={`${name} profile`} className="w-full h-full object-cover" />
            
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
