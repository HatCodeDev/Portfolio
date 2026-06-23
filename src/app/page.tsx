import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkExperience from "./components/WorkExperience";
import Projects from "./components/Projects";
import AboutMe from "./components/AboutMe";

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-brand-bg min-h-screen">
      <Navbar />
      <Hero />
      <WorkExperience />
      <Projects />
      <AboutMe />
    </div>
  );
}

