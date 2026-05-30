import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

export default function Navbar() {
  const links = [
    { name: "About", href: "#about" },
    { name: "Journey", href: "#journey" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Partners", href: "#partners" },
    { name: "Articles", href: "#articles" },
    { name: "Videos", href: "#videos" },
    { name: "Endorsements", href: "#endorsements" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-baseline gap-1 text-xl tracking-tight">
          <span className="font-bold text-white">Anvar</span>
          <span className="text-muted-foreground">Sathath</span>
        </a>
        
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center">
          <a
            href="https://www.linkedin.com/in/anvar-sathath-mba/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
