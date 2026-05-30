import { motion } from "framer-motion";
import { Building2, Cpu, Network, TrendingUp } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: Building2,
      title: "Portfolio Growth Architect",
      desc: "Building and scaling education portfolios through new business creation and strategic M&A."
    },
    {
      icon: Cpu,
      title: "AI-Led Transformation",
      desc: "Establishing innovation ecosystems, launching AI, XR and entrepreneurship programs."
    },
    {
      icon: Network,
      title: "Ecosystem Connector",
      desc: "Building and connecting networks and ecosystems that connect institutions to the future of learning."
    },
    {
      icon: TrendingUp,
      title: "Revenue Diversification",
      desc: "Proven commercial strategy execution and scalable revenue generation."
    }
  ];

  return (
    <section id="about" className="py-24 bg-card/30 border-y border-border/40">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mb-16"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">About</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-10 text-white">A Builder of Unicorn-Level<br />
            <span className="text-muted-foreground">Education Ventures</span>
          </h2>

          <div className="bg-background border border-border rounded-2xl p-8 md:p-10 mb-8">
            <blockquote className="text-lg md:text-xl text-white leading-relaxed italic">
              "My approach to commercialisation in education begins with three questions: Are we fully leveraging the capacity and capabilities we already have? Are we embracing the technologies and innovations that enhance productivity, learner experience, and institutional performance? And beyond our existing ecosystem, what strategic partnerships, integrations, or acquisitions can create greater value and sustainable competitive advantage? I believe the most successful education organisations grow by maximising internal potential, accelerating technological transformation, and building connected ecosystems that amplify impact."
            </blockquote>
            <footer className="mt-6 text-sm text-muted-foreground uppercase tracking-widest text-right">
              — Anvar Sathath
            </footer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 bg-background p-8 md:p-12 rounded-2xl border border-border"
        >
          <blockquote className="text-xl md:text-2xl font-serif italic text-white leading-relaxed">
            "Innovation in education is not moving at the pace of the transformations reshaping the rest of the world. An integrated ecosystem is building an environment that accelerates this change — where industry, education, AI and XR evolve together to fuel transformation and help both learners and businesses grow at the same pace. By creating an 'alternate reality' where the new generation already lives, it is giving bricks-and-mortar education the power to keep up with the 200x transformations hitting the market."
            <footer className="mt-6 text-sm font-sans not-italic text-muted-foreground uppercase tracking-widest text-right">
              — Anvar Sathath
            </footer>
          </blockquote>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <card.icon className="w-10 h-10 text-white mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
