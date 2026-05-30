import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const endorsements = [
  {
    quote: "It's a pleasure working with Mr. Anvar Sathath — he brings a consistently positive attitude to the workplace and demonstrates the qualities of a true visionary leader. I must say he is a great team player, who works collaboratively while maintaining the highest level of professionalism. What truly sets him apart is the ability to support and trust the team, empowering staff to perform at their best. I highly value the opportunity to work with him.",
    author: "Dr. Rashi Singh",
    role: "Head of Academics | PhD (Marketing Management) | Internal Quality Assurer | Curriculum Strategy & Innovation Leader | Creating Future-Ready Learning Opportunities",
    date: "January 24, 2026 · Worked with Anvar on the same team"
  },
  {
    quote: "I had the opportunity to work under Anvar for a short period, and in that time, he left a very positive impression on me. He is highly goal-driven, focused, and intentional about delivering results. He is also a strong team player who creates an environment of collaboration and accountability, ensuring everyone is aligned with shared objectives. His leadership style encourages ownership, clarity, and consistent progress. Working with him, even briefly, was a valuable experience, and I appreciate the standards and work ethic he brings to any team. I would confidently recommend him to any organisation seeking a driven and collaborative leader.",
    author: "Emmanuella Osinachi Akuanochi",
    role: "Business Development Manager, University of Law, UK (ULAW)",
    date: "January 8, 2026 · Worked with Anvar on the same team"
  },
  {
    quote: "Anvar is an exceptional person and deeply passionate about everything he does. Despite being in a leadership position, I have never seen him step back from responsibilities — He leads by example. He consistently motivates and encourages others, creating a positive and driven environment. His passion for education is truly admirable, and his strong work ethic is evident in the effort he puts into his work every day. We share the same philosophy that hard work pays off, which is why we connected so well. He is not only a strong and inspiring leader but also a genuinely good human being.",
    author: "Delita Bincy",
    role: "Customer Service Manager | HR & Talent Acquisition | Customer Experience | Administration | Procurement | Student Recruitment | 10+ Years' International Experience",
    date: "January 7, 2026 · Reported directly to Anvar"
  },
  {
    quote: "I had the privilege of working with Mr. Anvar as our Commercial Director at Regent, and I can confidently say he exemplifies exceptional leadership. As a mentor, he played a significant role in my professional development when I first joined the company. One of the qualities I admire most about Anvar is his open-door policy; he was always approachable and willing to provide guidance to anyone who needed it. During my time working alongside him, I learned the importance of maintaining pace and adaptability in a fast-paced environment. Anvar is not only an outstanding leader but also a lifelong learner, always eager to learn from others. Any organization seeking a dedicated and effective Director or Head should look no further — Anvar is the ideal candidate!",
    author: "Patson Sachirarwe",
    role: "International Student Recruitment | Driving Enrollment Growth Across Africa & UAE | Higher Education Marketing & Partnerships | High School Engagement | Motivational Speaker",
    date: "September 30, 2024 · Managed Anvar directly"
  },
  {
    quote: "I recall the days when Anvar Sathath and I began our journey at Regent in DKP, starting without a proper office space. It fills me with pride to witness how Regent has flourished in Dubai, expanding from 6 employees to over 250 staff within just one year, effectively managing more than 5 brands across Dubai and India. Anvar, alongside the CEO, has played a pivotal role in this growth. He possesses strong qualities as a commercial strategist, mentor, and courageous leader who is unstoppable in his pursuits. Anvar is also adept at talent hunting, team building, and is a passionate sales and marketing strategist. His execution pace and understanding of construction fundamentals are unmatched and essential for business success.",
    author: "Thoufeek Muhammed",
    role: "Growth Specialist | Global Marketing & Brand Strategy | AI-Led EdTech Campaigns | K-12 & Higher Education | Communications Expert | Regent Group | UK | Dubai",
    date: "March 27, 2024 · Worked with Anvar on the same team"
  },
  {
    quote: "I've had the pleasure of working closely with Mr. Anvar — our Chief Growth Officer — and I can confidently say he is one of the most driven and strategic growth leaders I've worked with. He has an exceptional ability to translate vision into execution. From building scalable growth strategies to optimizing conversions, partnerships, and market expansion, his approach is always data-driven, focused, and impactful. What truly sets him apart is his ownership mindset — he treats the organization's goals as his own and leads from the front. Beyond numbers and strategy, he is a strong people leader. He empowers teams, challenges assumptions, and creates a culture of accountability and innovation. His calm decision-making under pressure and clarity of thought make him a trusted leader and advisor. Any organization looking for a results-oriented, forward-thinking growth leader would be fortunate to have him.",
    author: "Zabih Ullah",
    role: "International Student Recruitment Lead | Driving Global Enrolment at TIIB | Connecting Students with Global Opportunities | Specialist in International Education and Partnerships",
    date: "February 1, 2026 · Zabih reported directly to Anvar"
  },
  {
    quote: "He is the most inspiring leader — he always positively acts towards the targeted things and his skills related with the sales strategies are beyond. I prefer to call him a great leader and there is no doubt that wherever he goes success will always be there with the positive vibes in the team.",
    author: "Rajesh Subedi",
    role: "Edu_tech | B2B Partnership | Outreach | International Student Recruitment | Regional Representative South East Asia | 7+ Years in International Student Recruitment | British Council Certified Counselor",
    date: "May 9, 2025 · Anvar was senior to Rajesh"
  },
  {
    quote: "I had the absolute pleasure of working closely with Mr Anvar at Regent Middle East, and I can confidently say he was one of the key driving forces behind the College's remarkable growth during that time. Anvar doesn't just lead — he uplifts, motivates, and brings out the best in those around him. Under his leadership, Regent didn't just grow — it evolved. Wishing him nothing but the best for the future — any team would be lucky to have him.",
    author: "Rishabh Sahni",
    role: "ERP & SaaS Sales Consultant | B2B Solution Sales | Software & ERP (Odoo) | UAE Market",
    date: "May 9, 2025 · Rishabh reported directly to Anvar"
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
          <p className="text-lg text-muted-foreground">8 recommendations from colleagues &amp; direct reports across the global education sector.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {endorsements.map((item, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 px-4">
                  <div className="bg-background p-8 md:p-12 rounded-2xl border border-border flex flex-col items-center text-center">
                    <Quote className="w-12 h-12 text-primary/20 mb-6" />
                    <p className="text-base md:text-lg text-white italic mb-8 leading-relaxed">"{item.quote}"</p>
                    <div>
                      <div className="font-bold text-white text-lg">{item.author}</div>
                      <div className="text-primary/80 text-sm font-medium mt-1 max-w-xl mx-auto">{item.role}</div>
                      <div className="text-muted-foreground text-xs mt-2">{item.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border bg-transparent"
              onClick={scrollPrev}
              data-testid="button-endorsement-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {endorsements.map((_, idx) => (
                <button
                  key={idx}
                  className={`h-2 rounded-full transition-all ${idx === selectedIndex ? "bg-white w-4" : "bg-white/20 w-2"}`}
                  onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                  data-testid={`button-endorsement-dot-${idx}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border bg-transparent"
              onClick={scrollNext}
              data-testid="button-endorsement-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
