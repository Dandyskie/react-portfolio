import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend
  { name: "HTML/CSS", level: 90, category: "frontend" },
  { name: "JavaScript", level: 50, category: "frontend" },
  { name: "React JS", level: 30, category: "frontend" },
  { name: "Bootstrap", level: 80, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Vue JS", level: 25, category: "frontend" },

  // Backend
  { name: "Laravel", level: 50, category: "backend" },
  { name: "PHP", level: 80, category: "backend" },
  { name: "SQL", level: 70, category: "backend" },

  // Tools
  { name: "Alight Motion", level: 90, category: "tools" },
  { name: "Github", level: 80, category: "tools" },
  { name: "Capcut", level: 75, category: "tools" },
  { name: "Adobe Lightroom", level: 50, category: "tools" },
  { name: "Canva", level: 50, category: "tools" },
  { name: "Figma", level: 45, category: "tools" },
  { name: "Visual Studio Code", level: 70, category: "tools" },
  { name: "Vercel", level: 50, category: "tools" },
  { name: "Pixellab", level: 40, category: "tools" },
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  // --- Jika all dan belum klik show all → tampilkan hanya 3 skill
  const displayedSkills =
    activeCategory === "all" && !showAll
      ? filteredSkills.slice(0, 3)
      : filteredSkills;

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        {/* ==== Filter Button ==== */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => {
                setActiveCategory(category);
                setShowAll(false); // reset saat ganti kategori
              }}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* ==== Skill Cards ==== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayedSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ==== More / Less Button ==== */}
        {activeCategory === "all" && filteredSkills.length > 3 && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 rounded-full bg-primary text-primary-foreground transition-colors duration-300 hover:bg-primary/90"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
