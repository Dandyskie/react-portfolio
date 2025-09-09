import { ArrowRight, ExternalLink, Github } from "lucide-react";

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
      "Interactive analytics dashboard with data visualization and filtering capabilities.",
    image: "/projects/project5.png",
    tags: ["JavaScript", "React.js", "CSS Tailwind"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 3,
    title: "DMS Vacation Landing Page",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing.",
    image: "/projects/project6.png",
    tags: ["HTML", "CSS Native"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 4,
    title: "SafePayGuard Landing Page",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing.",
    image: "/projects/project7.png",
    tags: ["HTML", "CSS Bootstrap"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },  
  {
    id: 5,
    title: "DYFurniture Landing Page",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing.",
    image: "/projects/project8.png",
    tags: ["HTML", "CSS Bootstrap", "JavaScript Vanilla"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },
  {
    id: 6,
    title: "Simple Portfolio Website",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing.",
    image: "/projects/project9.png",
    tags: ["HTML", "CSS Tailwind", "JavaScript Vanilla"],
    demoUrl: "#",
    githubUrl: "https://github.com/Dandyskie",
  },

  {
    id: 7, 
    title: "Tailwindcss Portfolio Website",
    description: "ini adalah landing page saja",
    image: "projects/project10.png",
    tags: ["HTML", "CSS Tailwind", "JavaScript Vanilla"],
    demoUrl:"#",
    githubUrl: "https://github.com/Dandyskie",
  },

];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Practice <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my latest projects. 
          These projects are my training to become a Frontend Developer.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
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
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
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
    </section>
  );
};
