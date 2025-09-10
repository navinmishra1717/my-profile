import { Github, Linkedin, Twitter, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2">
              <span className="text-foreground">navin</span>
              <span className="text-primary">mishra</span>
              <span className="text-foreground">.com</span>
            </div>
            <p className="text-muted-foreground">Full Stack & AI Developer</p>
          </div>

          <div className="flex justify-center space-x-4">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="#"
                aria-label="GitHub"
                className="hover:text-primary transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-primary transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="text-center md:text-right">
            <p className="text-muted-foreground flex items-center justify-center md:justify-end space-x-1">
              <span>© {currentYear} Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>by Navin Mishra</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
