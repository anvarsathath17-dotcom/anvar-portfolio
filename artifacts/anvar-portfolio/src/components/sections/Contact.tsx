import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();
  const [success, setSuccess] = useState(false);

  const onSubmit = (_data: unknown) => {
    setTimeout(() => {
      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Get in Touch</div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let's Build the<br />
              <span className="text-muted-foreground">Future Together</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md">
              Whether it's portfolio growth strategy, M&amp;A opportunities, or AI-driven education transformation — I'm always open to meaningful conversations.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-card rounded-lg border border-border text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Phone</div>
                  <a href="tel:+971588635711" className="text-muted-foreground hover:text-white transition-colors block">+971 588635711</a>
                  <a href="tel:+447737107077" className="text-muted-foreground hover:text-white transition-colors block">+44 7737 107077</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-card rounded-lg border border-border text-white">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">WhatsApp</div>
                  <a
                    href="https://wa.me/971588635711"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-white transition-colors"
                    data-testid="link-whatsapp"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-card rounded-lg border border-border text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Email</div>
                  <a href="mailto:anvarsathath7@gmail.com" className="text-muted-foreground hover:text-white transition-colors">
                    anvarsathath7@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-card rounded-lg border border-border text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">Location</div>
                  <div className="text-muted-foreground">Damac Hills 2, Dubai, UAE</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-2xl border border-border"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-muted-foreground mb-8">I'll get back to you within 24 hours.</p>

            {success ? (
              <div className="bg-primary/10 border border-primary/20 text-white p-6 rounded-xl text-center">
                <p className="font-medium text-lg mb-2">Message Sent Successfully</p>
                <p className="text-muted-foreground text-sm">Thank you for reaching out. I'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  placeholder="Your Name"
                  {...register("name", { required: true })}
                  className="bg-background border-border"
                  data-testid="input-name"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  {...register("email", { required: true })}
                  className="bg-background border-border"
                  data-testid="input-email"
                />
                <Textarea
                  placeholder="Your Message"
                  rows={5}
                  {...register("message", { required: true })}
                  className="bg-background border-border resize-none"
                  data-testid="input-message"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-white text-black hover:bg-white/90"
                  disabled={isSubmitting}
                  data-testid="button-send-message"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
