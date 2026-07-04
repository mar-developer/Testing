import { useTheme } from "@/hooks/useTheme";
import { Sidebar } from "@/components/sections/Sidebar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Packages } from "@/components/sections/Packages";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="v3shell min-h-screen bg-bg text-text">
      <Sidebar theme={theme} onToggleTheme={toggleTheme} />
      <main className="min-w-0">
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <About />
        <Packages />
        <Testimonials />
        <Contact />
      </main>
    </div>
  );
}
