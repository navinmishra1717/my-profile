import { Calendar, MapPin } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Leader Student",
      company: "GIAIC (Governor Initiative AI & Computing)",
      period: "September 2024 - Present",
      location: "Karachi, Pakistan",
      description:
        "Promoted to Leader Student based on exceptional performance and contributions. Mentoring fellow students, helping with complex coding problems, and mastering Python and AI development in Quarter 3.",
    },
    {
      title: "Full Stack Developer",
      company: "Freelance",
      period: "January 2023 - Present",
      location: "Remote",
      description:
        "Developing modern web applications using React, Next.js, and TypeScript. Building AI-powered solutions and helping clients bring their digital ideas to life.",
    },
    {
      title: "Frontend Developer",
      company: "Various Projects",
      period: "June 2022 - December 2022",
      location: "Karachi, Pakistan",
      description:
        "Started my journey in web development, focusing on HTML, CSS, JavaScript, and React. Built responsive websites and learned the fundamentals of modern web development.",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-gradient-card backdrop-blur-sm rounded-2xl p-8 shadow-card border border-border/50 animate-slide-up relative"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-4 h-4 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-primary font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col md:items-end space-y-1 mt-2 md:mt-0">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-1" />
                          {exp.period}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {index < experiences.length - 1 && (
                  <div className="absolute left-2 -bottom-4 w-0.5 h-8 bg-border"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
