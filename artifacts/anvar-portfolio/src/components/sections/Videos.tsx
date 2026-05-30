import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

export default function Videos() {
  const videos = [
    {
      title: "UAE to the World – LinkedIn Post",
      desc: "Featured LinkedIn video on UAE education innovation and global outreach."
    },
    {
      title: "Education Innovation & Industry-Academia",
      desc: "Bridging education innovation with industry partnerships and the future of learning."
    },
    {
      title: "Master One Skill – TIIB Growth Mindset",
      desc: "TIIB's philosophy on focused growth, mastery, and entrepreneurial mindset."
    }
  ];

  return (
    <section id="videos" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Media</div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Videos</h2>
          <p className="text-lg text-muted-foreground">Keynotes, interviews, and insights on education growth and innovation.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((vid, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video bg-card border border-border rounded-xl mb-4 relative overflow-hidden flex items-center justify-center group-hover:border-primary/50 transition-colors">
                <PlayCircle className="w-16 h-16 text-muted-foreground/50 group-hover:text-white group-hover:scale-110 transition-all" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{vid.title}</h3>
              <p className="text-muted-foreground">{vid.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
