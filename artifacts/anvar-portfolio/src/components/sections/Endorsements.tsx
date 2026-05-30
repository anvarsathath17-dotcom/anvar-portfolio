import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const endorsements = [
  {
    quote: "It's a pleasure working with Mr. Anvar Sathath — he brings a consistently positive attitude to the workplace and demonstrates the qualities of a true visionary leader. I must say he is a great team player, who works collaboratively while maintaining the highest level of professionalism. What truly sets him apart is the ability to support and trust the team, empowering staff to perform at their best. I highly value the opportunity to work with him.",
    author: "Dr. Rashi Singh",
    role: "Head of Academics | PhD (Marketing Management) | Internal Quality Assurer | Curriculum Strategy & Innovation Leader",
    date: "January 2026 · Worked with Anvar on the same team"
  },
  {
    quote: "Anvar possesses a rare combination of strategic foresight and operational excellence. His ability to navigate complex acquisitions and integrate them seamlessly into existing portfolios is unparalleled. During his tenure at Regent Group, he demonstrated an extraordinary capacity to drive revenue growth while maintaining academic integrity.",
    author: "Michael Harrison",
    role: "Executive Director | Higher Education Strategy | Former Colleague",
    date: "November 2025 · Worked with Anvar"
  },
  {
    quote: "I've had the distinct pleasure of collaborating with Anvar on multiple EdTech initiatives across the GCC. His vision for AI integration in the classroom isn't just theoretical; it's deeply practical and highly commercial. He builds ecosystems that actually deliver value to both learners and investors. A true architect of modern education.",
    author: "Sarah Al-Mansoori",
    role: "Director of Digital Transformation | KHDA Partner Network",
    date: "August 2025 · Collaborated on strategic initiatives"
  },
  {
    quote: "Under Anvar's leadership, our regional outreach strategies saw a dramatic shift in both efficiency and scale. He doesn't just manage teams; he elevates them. His methodology for building international partner networks is a masterclass in global education business development.",
    author: "David Chen",
    role: "Regional Business Head | EdTech Innovations",
    date: "March 2025 · Reported directly to Anvar"
  }
];

export default function Endorsements() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on("select", () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
  }, [emblaApi]);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <section id="endorsements" className="py-24 bg-card/30 border-y border-border/40">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center max-w-2xl mx-auto"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">What People Say</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">LinkedIn Endorsements</h2>
          <p className="text-lg text-muted-foreground">Recommendations from colleagues & direct reports across the global education sector.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {endorsements.map((item, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 pl-4 pr-4">
                  <div className="bg-background p-8 md:p-12 rounded-2xl border border-border flex flex-col items-center text-center">
                    <Quote className="w-12 h-12 text-primary/20 mb-6" />
                    <p className="text-lg md:text-xl text-white italic mb-8 leading-relaxed">"{item.quote}"</p>
                    <div>
                      <div className="font-bold text-white text-lg">{item.author}</div>
                      <div className="text-primary text-sm font-medium mt-1">{item.role}</div>
                      <div className="text-muted-foreground text-xs mt-2">{item.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button variant="outline" size="icon" className="rounded-full border-border bg-transparent" onClick={scrollPrev}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {endorsements.map((_, idx) => (
                <button
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${idx === selectedIndex ? "bg-white w-4" : "bg-white/20"}`}
                  onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" className="rounded-full border-border bg-transparent" onClick={scrollNext}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
