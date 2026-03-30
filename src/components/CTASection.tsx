import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/8 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[120px]" />
      </div>
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center bento-item gradient-border !py-16"
        >
          <Sparkles size={32} className="text-primary mx-auto mb-4" />
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Ready to Build a{" "}
            <span className="gradient-text">Self-Managing</span> Website?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Let's turn your Google Sheet into a powerful, dynamic website. No coding required. Get started in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="btn-primary-glow px-8 py-3.5 rounded-xl text-base font-semibold text-primary-foreground flex items-center gap-2">
              Start Your Project <ArrowRight size={18} />
            </a>
            <a href="#how-it-works" className="glass px-8 py-3.5 rounded-xl text-base font-semibold text-foreground hover:border-primary/30 transition-colors">
              Learn More
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
