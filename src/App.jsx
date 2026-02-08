import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import AboutTimeline from "./components/AboutTimeline";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <NavBar />
      <main>
        <Hero />
        <AboutTimeline />
        <Project />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

 