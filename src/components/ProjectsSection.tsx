import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Free Resume Builder",
      description:
        "Create professional resumes with customizable templates, instant preview, and free downloads.",
      image: "🔧",
      tags: ["Next.js", "Tailwind CSS", "MongoDB"],
      demoLink: "#",
      codeLink: "#",
    },
    {
      title: "Blogafay",
      description:
        "A full-stack blog website with admin controls for post management and an interactive comment system for readers.",
      image: "📝",
      tags: ["Next.js", "Tailwind CSS", "MongoDB"],
      demoLink: "#",
      codeLink: "#",
    },
    {
      title: "AI Chat Assistant",
      description:
        "An intelligent chatbot powered by modern AI technologies for customer support and general assistance.",
      image: "🤖",
      tags: ["Python", "AI Development", "React"],
      demoLink: "#",
      codeLink: "#",
    },
    {
      title: "E-commerce Platform",
      description:
        "Full-featured online store with payment integration, inventory management, and user authentication.",
      image: "🛒",
      tags: ["Next.js", "PostgreSQL", "Stripe"],
      demoLink: "#",
      codeLink: "#",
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
