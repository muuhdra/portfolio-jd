import React from "react";

// Sections
import Hero from "./components/Hero.jsx";
import Motivation from "./components/Motivation.jsx";
import Skills from "./components/Skills.jsx";
import FeaturedProjects from "./components/FeaturedProjects.jsx";
import Work from "./components/Work.jsx";
import Contact from "./components/Contact.jsx";
import FloatingNav from "./components/FloatingNav.jsx";
import ContactModal from "./components/ContactModal.jsx";

export default function App() {
  return (
    <div className="bg-dot-grid text-gray-200 min-h-screen w-full font-typewriter">
        <div className="max-w-3xl mx-auto px-4 py-8">
          {/* Hero */}
          <section id="profile" className="mb-16">
            <Hero />
          </section>

          {/* Motivation */}
          <section id="motivation" className="mb-16">
            <Motivation />
          </section>

          {/* Skills */}
          <section id="skills" className="mb-16">
            <Skills />
          </section>

          {/* Featured projects */}
          <section id="projects" className="mb-16">
            <FeaturedProjects />
          </section>

          {/* Work */}
          <section id="work" className="mb-16">
            <Work />
          </section>

          {/* Contact */}
          <section id="contact" className="mb-16">
            <Contact />
          </section>
          <FloatingNav />

          {/* Footer */}
          <footer className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Jordi Dangoh. All rights reserved.
          </footer>
        </div>
      <ContactModal />
    </div>
  );
}
