import { motion } from "framer-motion";

export default function Portfolio() {
  const brands = [
    { name: "TIIB", label: "The Innovation Institute of Business" },
    { name: "Regent College London", label: "Higher Education" },
    { name: "Regent Middle East", label: "Transnational Education" },
    { name: "Regent India", label: "Tech Support & Operations" },
    { name: "GIH School", label: "K-12 Education, Dubai" },
    { name: "UKCBC", label: "UK College of Business & Computing" },
    { name: "BYJU'S", label: "The Learning App" },
    { name: "BYJU'S EarlyLearn", label: "Early Childhood EdTech" },
    { name: "Goldex Investments", label: "Commercial Portfolio, London" }
  ];

  return (
    <section id="portfolio" className="py-24 bg-card/30 border-y border-border/40">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Portfolio</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Brands I Have Supported</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-8 rounded-xl flex flex-col items-center justify-center text-center group"
            >
              <h3 className="text-2xl font-black text-black mb-2 uppercase tracking-tight group-hover:scale-105 transition-transform">
                {brand.name}
              </h3>
              <p className="text-sm text-gray-500 font-medium">{brand.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
