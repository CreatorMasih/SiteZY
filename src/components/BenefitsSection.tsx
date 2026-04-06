import { motion } from "framer-motion";
import { Clock, DollarSign, Users, Sparkles, Lock, TrendingUp } from "lucide-react";

const benefits = [
  { icon: Clock, title: "Save Time", description: "Update content in seconds without waiting for developers or deployments." },
  { icon: DollarSign, title: "Cut Costs", description: "No expensive CMS licenses or developer hours for simple content changes." },
  { icon: Users, title: "Team-Friendly", description: "Anyone on your team can manage website content — no training needed." },
  { icon: Sparkles, title: "Always Fresh", description: "Your website content stays current with real-time synchronization." },
  { icon: Lock, title: "Secure & Reliable", description: "Built with modern standards and enterprise-grade security practices." },
  { icon: TrendingUp, title: "Scale Easily", description: "From small business websites to larger systems, your platform scales with growth." },
];

const BenefitsSection = () => {
  return (
    <section id="benefits" className="section-padding relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">BENEFITS</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Why <span className="gradient-text">Clients Love It</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bento-item text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <b.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
