import { Button } from "@/components/ui/button";
import GithubIcon from "./ui/github";
import LinkedinIcon from "./ui/linkedin";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2">
              <span className="text-foreground">navin</span>
              <span className="text-muted-foreground"> </span>
              <span className="text-primary">mishra</span>
            </div>
            <p className="text-muted-foreground">Full Stack Developer</p>
          </div>

          <div className="flex justify-center space-x-6">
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

          <div className="text-center md:text-right">
            <p className="text-muted-foreground flex items-center justify-center md:justify-end space-x-1">
              <span>© {currentYear}</span>
              <span>by Navin Mishra</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
