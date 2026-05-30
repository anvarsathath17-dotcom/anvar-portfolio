import { motion } from "framer-motion";
import partnerDubai from "@assets/s4_1780172077509.png";
import partnerKC from "@assets/s3_1780172077509.png";
import partnerAlShafar from "@assets/S1_1780172077481.png";
import partnerMeghe from "@assets/s2_1780172077482.png";
import studiumLogo from "@assets/Screenshot_2026-05-29_at_9.49.21_PM_1780173003143.png";

const partners: { name: string; img?: string; isText?: boolean }[] = [
  { name: "Dubai Knowledge (KHDA)", img: partnerDubai },
  { name: "Pearson", isText: true },
  { name: "KC Overseas Education", img: partnerKC },
  { name: "Al Shafar Group", img: partnerAlShafar },
  { name: "Meghe Group", img: partnerMeghe },
  { name: "We Are Global", isText: true },
  { name: "Global Advocacy & Legal Counsel", isText: true },
  { name: "Studium Alliance", img: studiumLogo },
  { name: "LEK Consulting", isText: true },
  { name: "Colliers International", isText: true }
];

export default function Partners() {
  return (
    <section id="partners" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Stakeholders &amp; Partners</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Trusted Network</h2>
          <p className="text-lg text-muted-foreground">Strategic stakeholders and partners I've collaborated with across the education and business landscape.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {partners.map((partner, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card border border-border rounded-lg p-5 flex flex-col items-center justify-center gap-3 h-32 hover:border-white/30 transition-all duration-300"
              data-testid={`card-partner-${idx}`}
            >
              {partner.img ? (
                <img
                  src={partner.img}
                  alt={partner.name}
                  className="max-h-14 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              ) : (
                <span className="font-bold text-white text-center text-sm leading-tight">{partner.name}</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
