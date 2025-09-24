import { useState } from "react";
import { ArrowRight, ExternalLink, Github, X } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Hospital Management System",
    description: "I made it during my vocational practical exam in grade 11",
    image: "/projects/project4.png",
    tags: ["Vue.js", "Laravel", "JavaScript"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 2,
    title: "Modern Portfolio Website",
    description:
      "This website is actually not finished and has not been deployed, so it is just a practice project.",
    image: "/projects/project5.png",
    tags: ["JavaScript", "React.js", "Tailwind"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 3,
    title: "DMS Vacation Landing Page",
    description:
      "This website is a former bootstrap practice project from my 11th grade days and when I first started to learn about web development.",
    image: "/projects/project6.png",
    tags: ["HTML", "Bootstrap", "Javascript"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 4,
    title: "SafePayGuard Landing Page",
    description:
      "This website is also a former bootstrap training project, and this is the first website I made using bootstrap.",
    image: "/projects/project7.png",
    tags: ["HTML", "Bootstrap"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 5,
    title: "DYFurniture Landing Page",
    description:
      "This website is my landing page project from my teacher at that time, and it also uses bootstrap.",
    image: "/projects/project8.png",
    tags: ["HTML", "CSS Bootstrap", "JavaScript"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 6,
    title: "Simple Portfolio Website",
    description:
      "This website is my casual project using Tailwind when I first got to know Tailwind.",
    image: "/projects/project9.png",
    tags: ["HTML", "CSS Tailwind", "JavaScript"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 7,
    title: "Tailwindcss Portfolio Website",
    description:
      "If this is my first portfolio website and the first time I have deployed a website",
    image: "projects/project10.png",
    tags: ["HTML", "CSS Tailwind", "JavaScript"],
    demoUrl: "https://dyportfolio.vercel.app",
    githubUrl: "https://github.com/Dandyskie",
  },
];

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = () => setSelectedProject(null);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Practice <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my latest projects.
          These projects are my training to become a Frontend Developer.
        </p>

        {/* ===== GRID PROJECTS ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover cursor-pointer"
              onClick={() => setSelectedProject(project)} // <-- buka modal
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      onClick={(e) => e.stopPropagation()}
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      onClick={(e) => e.stopPropagation()}
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Dandyskie"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* ===== MODAL ===== */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-card rounded-lg max-w-lg w-full p-6 relative">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-foreground/80 hover:text-primary"
            >
              <X size={24} />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 object-cover rounded-md mb-4"
            />

            <h3 className="text-2xl font-bold mb-2">{selectedProject.title}</h3>
            <p className="text-muted-foreground mb-4">
              {selectedProject.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {selectedProject.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex space-x-4">
              <a
                href={selectedProject.demoUrl}
                target="_blank"
                className="text-foreground/80 hover:text-primary flex items-center gap-1"
              >
                <ExternalLink size={18} /> Demo
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                className="text-foreground/80 hover:text-primary flex items-center gap-1"
              >
                <Github size={18} /> Github
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
