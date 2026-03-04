import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { motion } from "framer-motion";
import TerritoryMap from "@/components/TerritoryMap";

// Since we are moving the content of the other pages here, 
// we can define them as components within this file.

const Crew = () => (
  <div id="crew" className="w-full min-h-screen bg-background text-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-32">
      <h1 className="font-display text-5xl md:text-7xl font-bold text-silver mb-8">
        THE CREW
      </h1>
      <p className="text-lg text-white/70">
        Meet the members of the South Side Ballas.
      </p>
    </div>
  </div>
);

const Operations = () => (
  <div id="operations" className="w-full min-h-screen bg-background text-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-32">
      <h1 className="font-display text-5xl md:text-7xl font-bold text-silver mb-8">
        OPERATIONS
      </h1>
      <p className="text-lg text-white/70">
        Explore the activities and missions of the South Side Ballas.
      </p>
    </div>
  </div>
);

const Territory = () => (
  <div id="territory" className="w-full min-h-screen bg-background text-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-32">
      <h1 className="font-display text-5xl md:text-7xl font-bold text-silver mb-8">
        TERRITORY
      </h1>
      <p className="text-lg text-white/70 mb-8">
        Discover the areas under the control of the South Side Ballas. Use your mouse to zoom and pan.
      </p>
      <TerritoryMap />
    </div>
  </div>
);

const Manifesto = () => (
  <div id="manifesto" className="w-full min-h-screen bg-background text-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-32">
      <h1 className="font-display text-5xl md:text-7xl font-bold text-silver mb-8">
        MANIFESTO
      </h1>
      <p className="text-lg text-white/70">
        Learn about the philosophy, rules, and code of conduct of the South Side Ballas.
      </p>
    </div>
  </div>
);

export default function Home() {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background"
    >
      <Navbar />
      <Hero />
      <Crew />
      <Operations />
      <Territory />
      <Manifesto />
    </motion.main>
  );
}
