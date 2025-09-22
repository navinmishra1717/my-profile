import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Kata Khane",
      description:
        "A food hunting web application that allows users to explore from a variety of restaurants.",
      image: "🍔",
      tags: ["React.js", "Tailwind CSS", "TypeScript"],
      demoLink: "https://navinmishra1717.github.io/kata-khane/",
      codeLink: "https://github.com/navinmishra1717/kata-khane",
    },
    {
      title: "Syllabus Checker",
      description:
        "A web application to help students and educators check and manage engineering syllabi efficiently.",
      image: "📚",
      tags: ["React.js", "Tailwind CSS", "TypeScript"],
      demoLink: "https://navinmishra1717.github.io/syllabus-checker/",
      codeLink: "https://github.com/navinmishra1717/syllabus-checker",
    },
    {
      title: "Pogozo",
      description:
        "A practice management software for businesses offering appointments and classes bookings, marketing and payments.",
      image: "📅",
      tags: ["Nestjs", "Nextjs", "TypeScript", "MongoDB", "Stripe"],
      demoLink: "https://pogozo.com/",
      codeLink: "#",
    },
    {
      title: "Waft Engine",
      description:
        "An open source platform for developers to create small to enterprise level MERN web applications.",
      image: "🛒",
      tags: ["Node.js", "React", "Redux", "MongoDB"],
      demoLink: "http://waftengine.org/",
      codeLink: "https://github.com/WaftTech/WaftEngine",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="bg-gradient-card backdrop-blur-sm rounded-2xl shadow-card border border-border/50 overflow-hidden hover:scale-105 transition-transform duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="p-8">
                  <div className="text-6xl mb-6 text-center">
                    {project.image}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4">
                    <Button
                      variant="default"
                      size="sm"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
