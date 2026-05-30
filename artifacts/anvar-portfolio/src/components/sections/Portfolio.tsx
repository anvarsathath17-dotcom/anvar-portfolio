import { motion } from "framer-motion";
import regentLondonLogo from "@assets/Screenshot_2026-05-29_at_9.09.53_PM_1780173003146.png";
import regentMELogo from "@assets/Screenshot_2026-05-29_at_9.10.35_PM_1780173003145.png";
import ukcbcLogo from "@assets/Screenshot_2026-05-29_at_9.11.26_PM_1780173003145.png";
import byjusLogo from "@assets/Screenshot_2026-05-29_at_9.12.43_PM_1780173003145.png";
import byjusEarlyLearnLogo from "@assets/Screenshot_2026-05-29_at_9.12.54_PM_1780173003144.png";
import goldexLogo from "@assets/Screenshot_2026-05-29_at_9.13.41_PM_1780173003144.png";
import hubxLogo from "@assets/Screenshot_2026-05-29_at_9.22.33_PM_1780173003143.png";
import gihLogo from "@assets/Screenshot_2026-05-30_at_9.40.18_PM_1780173003139.png";

const brands = [
  {
    label: "TIIB – The Innovation Institute of Business",
    isText: true,
    textName: "TIIB"
  },
  {
    label: "Regent College London",
    img: regentLondonLogo
  },
  {
    label: "Regent Middle East",
    img: regentMELogo
  },
  {
    label: "Regent HubX",
    img: hubxLogo
  },
  {
    label: "Gulf Indian High School – Dubai",
    img: gihLogo
  },
  {
    label: "UK College of Business and Computing (UKCBC) – Dubai & London",
    img: ukcbcLogo
  },
  {
    label: "BYJU'S – The Learning App",
    img: byjusLogo
  },
  {
    label: "BYJU'S EarlyLearn",
    img: byjusEarlyLearnLogo
  },
  {
    label: "Goldex Investments – London",
    img: goldexLogo
  }
];

export default function Portfolio() {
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
          <h2 className="text-3xl md:text-5xl font-bold text-white">Brands I Have Supported in Their Growth Journey</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {brands.map((brand, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-xl p-5 flex flex-col items-center justify-center text-center gap-3 min-h-[120px] group hover:shadow-lg transition-shadow"
              data-testid={`card-brand-${idx}`}
            >
              {brand.img ? (
                <img
                  src={brand.img}
                  alt={brand.label}
                  className="max-h-14 max-w-full object-contain group-hover:scale-105 transition-transform"
                />
              ) : (
                <span className="text-2xl font-black text-black uppercase tracking-tight">
                  {brand.textName}
                </span>
              )}
              <p className="text-xs text-gray-500 font-medium leading-tight">{brand.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
