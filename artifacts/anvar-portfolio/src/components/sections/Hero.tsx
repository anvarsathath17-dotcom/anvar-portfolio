import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import anvarPhoto from "@assets/ChatGPT_Image_May_30,_2026,_10_56_27_PM_1780172121375.png";

export default function Hero() {
  return (
    <section className="pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-16">
        <motion.div 
          className="flex-1 space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm">
            Chief Growth Officer – Strategy & Organizational Growth
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white flex flex-col gap-2">
            <span>Anvar <span className="text-muted-foreground font-normal">Sathath</span></span>
          </h1>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            <p>
              A growth-focused education leader with a proven track record of delivering over AED 250 million in strategic impact across the UAE, UK, and international markets. Experienced in transforming educational institutions through AI adoption, innovation, commercialization, revenue diversification, strategic partnerships, mergers and acquisitions, and future-ready learning ecosystems.
            </p>
            <p>
              Passionate about helping educational institutions, investors, and industry partners unlock sustainable growth by aligning institutional strategies with emerging workforce demands, technological advancement, and the UAE's D33 and E33 agendas. Proven expertise in establishing innovation ecosystems, launching AI, XR, entrepreneurship, and executive education initiatives, while building international advisory networks that connect academia, industry, and government to shape the future of learning.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-primary">AED 250M+ in Strategic Impact</h2>

          <div className="flex flex-wrap items-center gap-4 pt-4">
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

          <div className="pt-12 border-t border-border/40 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-white mb-1">250M+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">AED Value Impact</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">39M</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">AED Revenue Scaled (2 yrs)</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">47yr</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Legacy Integration</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="flex-1 lg:max-w-lg w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border/50 bg-card">
            <img 
              src={anvarPhoto} 
              alt="Anvar Sathath" 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
