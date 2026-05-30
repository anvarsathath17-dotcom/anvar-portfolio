import { Linkedin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 mt-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-baseline gap-1 text-2xl tracking-tight">
            <span className="font-bold text-white">Anvar</span>
            <span className="text-muted-foreground">Sathath</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Chief Growth Officer | AI-Driven Education Innovator
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/anvar-sathath-mba/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="tel:+971588635711"
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 pt-8 border-t border-border/40 text-center md:text-left">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Anvar Sathath. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
