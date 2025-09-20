import { Progress } from "@/components/ui/progress";

const SkillsSection = () => {
  const skills = [
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 80 },
    { name: "Node.js", level: 95 },
    { name: "Express", level: 90 },
    { name: "HTML/CSS", level: 75 },
    { name: "React", level: 90 },
    { name: "Next.js", level: 75 },
    { name: "MongoDB", level: 90 },
    { name: "PostgreSQL", level: 75 },
    { name: "GraphQL", level: 85 },
    { name: "REST APIs", level: 95 },
    { name: "Docker", level: 80 },
    { name: "AWS", level: 75 },
    { name: "Git", level: 90 },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Skills
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-gradient-card backdrop-blur-sm rounded-lg p-6 shadow-card border border-border/50 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">
                    {skill.name}
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {skill.level}
                  </span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
