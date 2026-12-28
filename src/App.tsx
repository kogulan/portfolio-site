import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FocusAreas } from './components/FocusAreas';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { PROJECTS, type ProjectCaseStudy } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleNavigateModal = useCallback((direction: 'prev' | 'next') => {
    setSelectedProject((current) => {
      if (!current) return null;
      const currentIndex = PROJECTS.findIndex((p) => p.id === current.id);
      if (currentIndex === -1) return current;
      const nextIndex =
        direction === 'next'
          ? (currentIndex + 1) % PROJECTS.length
          : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIndex];
    });
  }, []);

  return (
    <div className="min-h-screen bg-obsidian-950 text-slate-100">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian-950"
      >
        Skip to projects
      </a>

      <Navbar />

      <main>
        <Hero />
        <Projects onSelectProject={setSelectedProject} />
        <About />
        <FocusAreas />
        <Contact />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
