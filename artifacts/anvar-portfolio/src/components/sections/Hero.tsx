import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import anvarPhoto from "@assets/IMG_3452_1780174725304.JPG";

export default function Hero() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">

          <motion.div
            className="flex-1 space-y-8 text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm">
              Chief Growth Officer – Strategy &amp; Organizational Growth
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
              Anvar <span className="text-muted-foreground font-normal">Sathath</span>
            </h1>

            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed max-w-xl">
              <p>
                A growth-focused education leader with a proven track record of delivering over AED 240 million in strategic impact across the UAE, UK, and international markets. Experienced in transforming educational institutions through AI adoption, innovation, commercialization, revenue diversification, strategic partnerships, mergers and acquisitions, and future-ready learning ecosystems.
              </p>
              <p>
                Passionate about helping educational institutions, investors, and industry partners unlock sustainable growth by aligning institutional strategies with emerging workforce demands, technological advancement, and the UAE's D33 and E33 agendas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button size="lg" asChild className="bg-white text-black hover:bg-white/90">
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-border hover:bg-accent hover:text-white">
                <a href="https://www.linkedin.com/in/anvar-sathath-mba/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </a>
              </Button>
            </div>

            <div className="pt-10 border-t border-border/40 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-white mb-1">240M+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">AED Value Impact</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">39M</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">AED Revenue Scaled (2 yrs)</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">360+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Team Built</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="w-full lg:w-[420px] flex-shrink-0"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-border/50 bg-card">
              <img
                src={anvarPhoto}
                alt="Anvar Sathath"
                className="object-cover object-top w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
