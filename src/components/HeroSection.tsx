import { Github, Linkedin, Twitter } from "lucide-react";
import profileImage from "@/assets/profile.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-bg px-4 pt-20">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Hello! I'm <span className="text-primary">Hassan RJ</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground">
                Full Stack & AI Developer
              </p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I build exceptional digital experiences for the web and develop AI
              applications. Currently studying at GIAIC, specializing in modern
              web technologies and artificial intelligence.
            </p>

            <div className="flex items-center space-x-4">
              <Button
                variant="default"
                size="lg"
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90"
              >
                Get In Touch
              </Button>
              <div className="flex space-x-3">
                <Button variant="ghost" size="icon" asChild>
                  <a href="#" aria-label="GitHub">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="#" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="#" aria-label="Twitter">
                    <Twitter className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-soft animate-float">
                <img
                  src={profileImage}
                  alt="Hassan RJ - Full Stack & AI Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full -z-10 blur-2xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
