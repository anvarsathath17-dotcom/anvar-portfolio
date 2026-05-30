import { motion } from "framer-motion";
import partnerDubai from "@assets/s4_1780173099682.png";
import partnerPearson from "@assets/s7_1780173099683.png";
import partnerKC from "@assets/s3_1780173099681.png";
import partnerAlShafar from "@assets/S1_1780173099679.png";
import partnerMeghe from "@assets/s2_1780173099680.png";
import partnerGlobal from "@assets/s8_1780173099684.png";
import partnerKhalid from "@assets/s5_1780173099682.png";
import studiumLogo from "@assets/Screenshot_2026-05-29_at_9.49.21_PM_1780173003143.png";
import emiratesIslamicLogo from "@assets/Screenshot_2026-05-31_at_12.49.22_AM_1780174213451.png";

const partners: { name: string; img: string }[] = [
  { name: "Dubai Knowledge (KHDA)", img: partnerDubai },
  { name: "Pearson", img: partnerPearson },
  { name: "KC Overseas Education", img: partnerKC },
  { name: "Al Shafar Group", img: partnerAlShafar },
  { name: "Meghe Group", img: partnerMeghe },
  { name: "Global Advocacy & Legal Counsel", img: partnerGlobal },
  { name: "Khalid Al-Ghurair Group", img: partnerKhalid },
  { name: "Studium Alliance", img: studiumLogo },
  { name: "Emirates Islamic", img: emiratesIslamicLogo },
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
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Trust &amp; Network</h2>
          <p className="text-lg text-muted-foreground">A few of the strategic stakeholders and partners are collaborators within a close education and business ecosystem.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {partners.map((partner, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-xl p-6 flex items-center justify-center h-32 hover:shadow-lg transition-shadow duration-300"
              data-testid={`card-partner-${idx}`}
            >
              <img
                src={partner.img}
                alt={partner.name}
                className="max-h-16 max-w-full object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
