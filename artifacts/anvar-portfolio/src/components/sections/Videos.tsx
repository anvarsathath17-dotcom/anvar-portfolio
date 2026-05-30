import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const videos = [
  {
    title: "UAE to the World",
    desc: "Featured LinkedIn video on UAE education innovation and global outreach.",
    youtubeId: "YfEZcKzejjY",
    linkedinUrl: "https://www.linkedin.com/posts/anvar-sathath-mba_uae-to-the-world-activity-7410333573037162496-UE7e?utm_source=share&utm_medium=member_ios"
  },
  {
    title: "Education Innovation & Industry-Academia",
    desc: "Bridging education innovation with industry partnerships and the future of learning.",
    youtubeId: "SSe9Zyxwwl8",
    linkedinUrl: "https://www.linkedin.com/posts/anvar-sathath-mba_educationinnovation-industryacademia-futureoflearning-activity-7413956434230566912-uyI_?utm_source=share&utm_medium=member_ios"
  },
  {
    title: "Master One Skill – TIIB Growth Mindset",
    desc: "TIIB's philosophy on focused growth, mastery, and entrepreneurial mindset.",
    youtubeId: "8k0lbfAKb_s",
    linkedinUrl: "https://www.linkedin.com/posts/tiib-dubai_masteroneskill-stayfocused-growth"
  }
];

export default function Videos() {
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
              className="flex flex-col"
            >
              <div className="aspect-video rounded-xl overflow-hidden mb-4 bg-card border border-border">
                <iframe
                  src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{vid.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 flex-1">{vid.desc}</p>
              <a
                href={vid.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors border border-border hover:border-white/40 rounded-lg px-4 py-2 w-fit"
                data-testid={`link-linkedin-video-${idx}`}
              >
                <ExternalLink className="w-4 h-4" />
                View on LinkedIn
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
