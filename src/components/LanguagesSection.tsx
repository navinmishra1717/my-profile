import { Progress } from "@/components/ui/progress";
import { Globe } from "lucide-react";

const LanguagesSection = () => {
  const languages = [
    { name: "Nepali", level: 100, proficiency: "Native" },
    { name: "English", level: 90, proficiency: "Fluent" },
    { name: "Hindi", level: 90, proficiency: "Professional" },
  ];

  return (
    <section id="languages" className="py-20 bg-gradient-bg">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Languages
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {languages.map((language, index) => (
              <div
                key={language.name}
                className="bg-gradient-card backdrop-blur-sm rounded-2xl p-8 shadow-card border border-border/50 animate-slide-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-foreground">
                        {language.name}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {language.proficiency}
                      </span>
                    </div>
                  </div>
                </div>
                <Progress value={language.level} className="h-3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;
