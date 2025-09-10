const TechStackSection = () => {
  const techStack = [
    { name: "Next.js", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "📘" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Python", icon: "🐍" },
    { name: "Node.js", icon: "🟢" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Git", icon: "📦" },
    { name: "VS Code", icon: "💻" },
    { name: "Vercel", icon: "▲" },
    { name: "Figma", icon: "🎭" },
  ];

  return (
    <section id="tech-stack" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Tech Stack
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            These are the technologies I work with to bring ideas to life.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={tech.name}
                className="bg-gradient-card backdrop-blur-sm rounded-2xl p-6 shadow-card border border-border/50 text-center hover:scale-105 transition-transform duration-300 animate-slide-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <h3 className="font-semibold text-foreground">{tech.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
