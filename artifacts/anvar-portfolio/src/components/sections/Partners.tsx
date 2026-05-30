import { motion } from "framer-motion";
import partner1 from "@assets/s4_1780172077509.png";
import partner2 from "@assets/s3_1780172077509.png";
import partner3 from "@assets/S1_1780172077481.png";
import partner4 from "@assets/s2_1780172077482.png";

export default function Partners() {
  const rows = [
    {
      img: partner1, name: "Dubai Knowledge (KHDA)"
    },
    {
      name: "Pearson", isText: true
    },
    {
      img: partner2, name: "KC Overseas Education"
    },
    {
      img: partner3, name: "Al Shafar Group"
    },
    {
      img: partner4, name: "Meghe Group"
    },
    {
      name: "Global Advocacy & Legal Counsel", isText: true
    },
    {
      name: "LEK Consulting", isText: true
    },
    {
      name: "Studium Alliance", isText: true
    },
    {
      name: "Colliers International", isText: true
    }
  ];

  return (
    <section id="partners" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Stakeholders & Partners</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Trusted Network</h2>
          <p className="text-lg text-muted-foreground">Strategic stakeholders and partners I've collaborated with across the education and business landscape.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {rows.map((partner, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card border border-border rounded-lg p-6 flex items-center justify-center h-32 grayscale hover:grayscale-0 transition-all duration-300"
            >
              {partner.img ? (
                <img src={partner.img} alt={partner.name} className="max-h-full max-w-full object-contain" />
              ) : (
                <span className="font-bold text-white text-center">{partner.name}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
