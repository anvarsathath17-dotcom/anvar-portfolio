import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Journey() {
  const experiences = [
    {
      title: "Chief Growth Officer – Strategic Management & Organizational Growth",
      company: "The Innovation Institute of Business (TIIB)",
      location: "Dubai, UAE",
      desc: "Leading institutional repositioning, AI & entrepreneurship program development, and innovation ecosystems. Established 18+ member international advisory network. Supported AED 2M startup fund, HCL, IBM & SRTIP partnerships, and growth initiatives projected toward AED 62M."
    },
    {
      title: "Commercial Director – Strategy & Organizational Growth",
      company: "Regent Middle East / Regent College London",
      location: "Dubai, UAE",
      desc: "Scaled institutional revenue from AED 800K to AED 39M with a potential acquisition. Delivered 211% YoY growth on single entities. Built international partner ecosystem across 11 countries, creating £1.6M in incremental revenue for Regent College London alone in one year. Grew the organisation from 5 staff to 360+ employees, with 80+ indirect reports and 80+ team members."
    },
    {
      title: "Commercial Director – Acquisition Integration",
      company: "Regents GIH School",
      location: "Dubai, UAE",
      desc: "Led end-to-end acquisition of GIH School into the Regent Group portfolio, currently having 4000+ students. Secured management control agreements within 2 months. Completed full integration of a 47-year legacy institution within 6 months."
    },
    {
      title: "Head of Sales – Strategy and Growth",
      company: "UK College of Business & Computing (UKCBC)",
      location: "Dubai, UAE",
      desc: "Delivered 40% YoY revenue growth. Built international agent ecosystems across Russia, China, Turkey, and Central Asia contributing ~26% of institutional revenue. Improved operational efficiency by 25% via CRM/ERP implementation."
    },
    {
      title: "Regional Business Development & Outreach Manager",
      company: "BYJU'S Future School",
      location: "GCC Region",
      desc: "Generated AED 8.5M+ in revenue across GCC markets. Led regional outreach campaigns, school engagement initiatives, and multi-channel ATL/BTL marketing across GCC territories."
    },
    {
      title: "Manager – Business Development & Strategy",
      company: "Goldex Investments",
      location: "London, UK",
      desc: "Led commercial operations and team of 18+ staff. Improved monthly commercial performance targets by 14% through operational optimization and targeted marketing initiatives."
    }
  ];

  return (
    <section id="journey" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Growth Journey</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white">From Vision to Impact</h2>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex gap-6 p-6 rounded-xl bg-card border border-border hover:border-muted-foreground/50 transition-all duration-300"
            >
              <div className="mt-1 flex-shrink-0">
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                <div className="text-primary mb-4 font-medium">
                  {exp.company} <span className="text-muted-foreground font-normal mx-2">·</span> <span className="text-muted-foreground font-normal">{exp.location}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
