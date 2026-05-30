import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const articles = [
  // Higher Ed & M&A
  {
    cat: "Higher Education & M&A",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "Strategic Alignment in UAE Education: My View on Taaleem's Acquisition of Kids First Group",
    link: "https://www.linkedin.com/pulse/strategic-alignment-uae-education-my-view-taaleems-kids-sathath-ptvnf"
  },
  {
    cat: "K-12 & Higher Ed",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "SURVIVAL OF THE FITTEST IN K-12 & HIGHER EDUCATION: CALL IT THE ERA OF PRODUCTIVITY REVOLUTION AND PACE",
    link: "https://www.linkedin.com/pulse/survival-fittest-k-12-higher-education-call-era-pace-anvar-sathath-f7wef"
  },
  {
    cat: "Higher Education",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "Rethinking Education: From Mass Delivery to Personalised Innovation",
    link: "https://www.linkedin.com/pulse/rethinking-education-from-mass-delivery-personalised-anvar-sathath-etowe"
  },
  {
    cat: "Higher Education",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "Mohammed bin Zayed University of Artificial Intelligence: A Strategic Engine for the Future of Education",
    link: "https://www.linkedin.com/pulse/mohammed-bin-zayed-university-artificial-intelligence-anvar-sathath-dpbxf"
  },
  {
    cat: "K-12 & Higher Ed",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "The GEMS Global Teacher Prize: A Blueprint for Impactful Education Campaigns",
    link: "https://www.linkedin.com/pulse/gems-global-teacher-prize-blueprint-impactful-anvar-sathath-zhf1f"
  },
  {
    cat: "Higher Education",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "Micro-Credentials & Digital Badging: The Future of Education in the UAE",
    link: "https://www.linkedin.com/pulse/micro-credentials-digital-badging-future-education-uae-anvar-sathath-odfef"
  },
  {
    cat: "Partnerships",
    color: "bg-blue-900/20 text-blue-300 border-blue-900/50",
    title: "Bridging the Readiness Gap Through Partnership",
    link: "https://www.linkedin.com/pulse/bridging-readiness-gap-through-partnership-anvar-sathath-hz9rf"
  },
  
  // AI & EdTech
  {
    cat: "AI & EdTech",
    color: "bg-emerald-900/20 text-emerald-300 border-emerald-900/50",
    title: "AI in Education: From Experiment to an $88B Global Transformation",
    link: "https://www.linkedin.com/pulse/ai-education-from-experiment-88b-global-anvar-sathath-iu5ie"
  },
  {
    cat: "AI & EdTech",
    color: "bg-emerald-900/20 text-emerald-300 border-emerald-900/50",
    title: "Market Overview & Key Trends: How AI Is Reshaping Education",
    link: "https://www.linkedin.com/pulse/market-overview-key-trends-how-ai-reshaping-education-anvar-sathath-fxsde/"
  },
  {
    cat: "AI & EdTech",
    color: "bg-emerald-900/20 text-emerald-300 border-emerald-900/50",
    title: "The 8 Fundamental Ways AI Is Reshaping Education — A Leadership Perspective",
    link: "https://www.linkedin.com/pulse/8-fundamental-ways-ai-reshaping-education-leadership-anvar-sathath-od9ce"
  },
  {
    cat: "AI & EdTech",
    color: "bg-emerald-900/20 text-emerald-300 border-emerald-900/50",
    title: "Khanmigo in K–12: A Strategic AI Advantage for GCC School Leadership",
    link: "https://www.linkedin.com/pulse/khanmigo-k12-strategic-ai-advantage-gcc-school-anvar-sathath-moive"
  },
  {
    cat: "AI & EdTech",
    color: "bg-emerald-900/20 text-emerald-300 border-emerald-900/50",
    title: "AI + Extended Reality: The Next Three Years Will Redefine How Students Learn",
    link: "https://www.linkedin.com/pulse/ai-extended-reality-next-three-years-redefine-how-students-sathath-kkupf"
  },
  {
    cat: "AI & EdTech",
    color: "bg-emerald-900/20 text-emerald-300 border-emerald-900/50",
    title: "A Major Move for the UAE's AI Future",
    link: "https://www.linkedin.com/pulse/major-move-uaes-ai-future-anvar-sathath-dtu6f"
  },

  // UAE Strategy
  {
    cat: "UAE Strategy",
    color: "bg-amber-900/20 text-amber-300 border-amber-900/50",
    title: "UAE: The World's AI Leader — And the Future Everyone Should Be Watching",
    link: "https://www.linkedin.com/pulse/uae-worlds-ai-leader-future-everyone-should-watching-anvar-sathath-gybnf"
  },
  {
    cat: "UAE Strategy",
    color: "bg-amber-900/20 text-amber-300 border-amber-900/50",
    title: "Abu Dhabi's Full-Stack Future: From Research to National Impact",
    link: "https://www.linkedin.com/pulse/abu-dhabis-full-stack-future-from-research-national-impact-sathath-oclof"
  },
  {
    cat: "UAE Strategy",
    color: "bg-amber-900/20 text-amber-300 border-amber-900/50",
    title: "UAE Startup Ecosystems: A New Era of Innovation",
    link: "https://www.linkedin.com/pulse/uae-startup-ecosystems-new-era-innovation-anvar-sathath-ao0if"
  },
  {
    cat: "UAE Strategy",
    color: "bg-amber-900/20 text-amber-300 border-amber-900/50",
    title: "From Oil to Ideas: Turning Dubai into a Global Education and Tech Export Hub",
    link: "https://www.linkedin.com/pulse/from-oil-ideas-turning-dubai-global-education-tech-export-sathath-52auf"
  },

  // Marketing Strategy
  {
    cat: "Marketing Strategy",
    color: "bg-purple-900/20 text-purple-300 border-purple-900/50",
    title: "Enhancing Marketing Strategies: How Educational Brands Can Stay Relevant and Engaging",
    link: "https://www.linkedin.com/pulse/enhancing-marketing-strategies-how-educational-brands-anvar-sathath-nc0hf"
  },
  {
    cat: "Marketing Strategy",
    color: "bg-purple-900/20 text-purple-300 border-purple-900/50",
    title: "Content is King: Social Media Content Creation Trends for 2025",
    link: "https://www.linkedin.com/pulse/content-king-social-media-creation-trends-2025-anvar-sathath-8m8vf"
  },
  {
    cat: "Marketing Strategy",
    color: "bg-purple-900/20 text-purple-300 border-purple-900/50",
    title: "From SaaS to AaaS: The Disruption of Marketing Tech You Can't Ignore",
    link: "https://www.linkedin.com/pulse/from-saas-aaas-disruption-marketing-tech-you-cant-ignore-sathath-otczf"
  },
  {
    cat: "Marketing Strategy",
    color: "bg-purple-900/20 text-purple-300 border-purple-900/50",
    title: "Outside the Well: Breaking Free from Human-Made Constraints in Marketing",
    link: "https://www.linkedin.com/pulse/outside-well-breaking-free-from-human-made-marketing-anvar-sathath-i6jlf"
  },

  // Leadership
  {
    cat: "Leadership",
    color: "bg-rose-900/20 text-rose-300 border-rose-900/50",
    title: "Latest Restructuring at Microsoft – What to Learn and Observe",
    link: "https://www.linkedin.com/pulse/latest-restructuring-microsoft-what-learn-observe-anvar-sathath-zf3hf"
  },
  {
    cat: "Leadership",
    color: "bg-rose-900/20 text-rose-300 border-rose-900/50",
    title: "\"The Future of Tele Business: What's Next?\" Bland.com - The Complete Teleoperator Agent",
    link: "https://www.linkedin.com/pulse/future-tele-business-whats-next-blandcom-complete-agent-sathath-o0qef"
  },
  {
    cat: "Leadership",
    color: "bg-rose-900/20 text-rose-300 border-rose-900/50",
    title: "Stay Focused with the Right Tool: Insights from My Experience",
    link: "https://www.linkedin.com/pulse/stay-focused-right-tool-insights-from-my-experience-anvar-sathath-c6rrf"
  }
];

export default function Articles() {
  return (
    <section id="articles" className="py-24 bg-card/30 border-y border-border/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Thought Leadership</div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Articles & Insights</h2>
            <p className="text-lg text-muted-foreground">24 published editions across Higher Education, AI, UAE Strategy & Marketing</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button asChild className="bg-white text-black hover:bg-white/90">
              <a href="https://www.linkedin.com/newsletters/eduai-strategy-growth-7167893278694850561/" target="_blank" rel="noopener noreferrer">
                Subscribe to EduAI Strategy & Growth
              </a>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, idx) => (
            <motion.a
              key={idx}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="group flex flex-col bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-colors h-full"
            >
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${article.color}`}>
                  {article.cat}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-6 group-hover:text-primary transition-colors flex-1">
                {article.title}
              </h3>
              <div className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-white transition-colors mt-auto">
                Read on LinkedIn <ExternalLink className="w-4 h-4 ml-2" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
