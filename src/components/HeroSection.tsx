import { motion } from "framer-motion";
import { ArrowRight, Zap, RefreshCw, Sheet } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-start md:items-center justify-center section-padding pt-36 md:pt-32 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8"
          >
            <span className="glow-dot" />
            <span className="text-xs font-mono text-muted-foreground">SiteZY • Client-Ready Web Solutions</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6"
          >
            We Build Websites That{" "}
            <span className="gradient-text">Bring You Clients</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            From business sites to custom dashboards, SiteZY delivers fast,
            modern and responsive websites that are ready to present to your
            audience and convert visitors into leads.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a href="#contact" className="btn-primary-glow px-8 py-3.5 rounded-xl text-base font-semibold text-primary-foreground flex items-center gap-2">
              Build My Website <ArrowRight size={18} />
            </a>
            <a href="#live-demo" className="glass px-8 py-3.5 rounded-xl text-base font-semibold text-foreground hover:border-primary/30 transition-colors flex items-center gap-2">
              View Live Demo
            </a>
          </motion.div>

          {/* Floating stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto"
          >
            {[
              { icon: RefreshCw, label: "Delivery Speed", value: "Fast" },
              { icon: Sheet, label: "Custom Design", value: "100%" },
              { icon: Zap, label: "Mobile Ready", value: "Always" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="bento-item flex items-center gap-3"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <stat.icon size={18} className="text-primary" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
