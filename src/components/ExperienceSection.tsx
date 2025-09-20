import { Calendar, MapPin } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Software Engineer",
      company: "Ebpearls",
      period: "June 2022 - Present",
      location: "Lalitpur, Nepal",
      description: [
        "Developed and maintained applications using nestjs, nodejs, typescript, graphql, mongodb and reactjs. Optimized existing codes to increase software performance and scalability.",
        "Mentored junior developers as a project lead and conducted code reviews to ensure code quality and best practices.",
        "Worked closely with senior developers and solution aechitects to design and implement complex features and functionalities with a focus on performance, scalability, and maintainability.",
        "Involved in product team of the company and built theme project to help developers for better development efficiency.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Coding Mountain",
      period: "February 2021 - May 2022",
      location: "Lalitpur, Nepal",
      description: [
        "Developed and maintained backend projects using nodejs, typescript, postgres and mongodb and frontend application using stacks like nextjs, reactjs that stayed up with challenging technology.",
        "Collaborated with cross-functional teams to define, design, and ship new features.",
        "Implemented robust RESTful APIs and ensured high performance and responsiveness to requests from the front-end.",
        "Implemented unit testing to determine software effectiveness and mend broken links or glitches in the system.",
      ],
    },
    {
      title: "Associate Software Engineer",
      company: "Waft Technology",
      period: "November 2018 - December 2020",
      location: "Lalitpur, Nepal",
      description: [
        "Built maintainable backend code in nodejs, express and REST API using mongodb as database that served data to the javascript front-end(React) based on user requirement.",
        'Developed internal open source project using MERN stack technology to help developers build their small to large scale applications: <a href="https://waftengine.org/" target="_blank"">https://waftengine.org</a>.',
      ],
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
                      {exp.description.map((desc, index) => (
                        <ul key={index} className="list-disc pl-4">
                          <li dangerouslySetInnerHTML={{ __html: desc }} />
                        </ul>
                      ))}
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
