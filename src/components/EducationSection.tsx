import { GraduationCap, Calendar } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      degree: "Artificial Intelligence & Computing",
      institution: "GIAIC (Governor Initiative)",
      period: "2024 - Present",
      status: "Currently in Quarter 3",
      description:
        "Comprehensive program covering AI development, Python programming, and modern computing technologies. Focus on practical AI applications and machine learning.",
    },
    {
      degree: "Full Stack Web Development",
      institution: "Self-taught & Online Courses",
      period: "2022 - 2024",
      status: "Completed",
      description:
        "Intensive learning in modern web technologies including React, Next.js, TypeScript, Node.js, and database management.",
    },
  ];

  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Education
          </h2>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-gradient-card backdrop-blur-sm rounded-2xl p-8 shadow-card border border-border/50 animate-slide-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">
                          {edu.degree}
                        </h3>
                        <p className="text-primary font-semibold">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="flex flex-col md:items-end space-y-1 mt-2 md:mt-0">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-1" />
                          {edu.period}
                        </div>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          {edu.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {edu.description}
                    </p>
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

export default EducationSection;
