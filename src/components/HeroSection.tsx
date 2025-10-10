import { TypeAnimation } from "react-type-animation";
import profileImage from "@/assets/profile.jpg";
import { Button } from "@/components/ui/button";
import LinkedinIcon from "./ui/linkedin";
import GithubIcon from "./ui/github";

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-bg px-4 pt-20"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Hello! I'm{" "}
                <TypeAnimation
                  sequence={[
                    500,
                    "Navin Mishra",
                    2500, // Wait 2 seconds
                  ]}
                  wrapper="span"
                  speed={65}
                  deletionSpeed={40}
                  repeat={Infinity}
                  className="text-primary transition-opacity duration-500"
                />
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground mt-2">
                <TypeAnimation
                  sequence={[1000, "Full Stack Developer", 2000]}
                  speed={55}
                  deletionSpeed={35}
                  repeat={Infinity}
                  wrapper="span"
                  className="transition-opacity duration-700"
                />
              </p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I build exceptional applications that solve real-world problems
              using modern technologies and AI. Let's create something amazing
              together!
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
              <div className="flex space-x-6">
                <Button variant="ghost" size="icon" asChild>
                  <a
                    href="https://github.com/navinmishra1717"
                    target="_blank"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a
                    href="https://www.linkedin.com/in/navin-mishra-33785118a/"
                    target="_blank"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="h-5 w-5" />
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
                  alt="Navin Mishra - Full Stack & AI Developer"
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
