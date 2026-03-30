import { motion } from "framer-motion";
import { FileSpreadsheet, Code2, Globe, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: FileSpreadsheet,
    step: "01",
    title: "Edit Your Sheet",
    description: "Add or update content in a simple Google Sheets spreadsheet — products, prices, testimonials, anything.",
  },
  {
    icon: Code2,
    step: "02",
    title: "We Connect It",
    description: "Our system bridges your sheet to your website using smart APIs that watch for changes automatically.",
  },
  {
    icon: RefreshCw,
    step: "03",
    title: "Auto-Sync Magic",
    description: "Changes appear on your website in under 2 seconds. No deploys, no waiting, no developer needed.",
  },
  {
    icon: Globe,
    step: "04",
    title: "Go Live Instantly",
    description: "Your website stays fresh and up-to-date. Filter, sort, and manage content like a pro — from a spreadsheet.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">HOW IT WORKS</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            From <span className="gradient-text">Spreadsheet</span> to Website
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Four simple steps to a self-updating website that you control entirely from Google Sheets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bento-item group relative"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-black text-primary/20 group-hover:text-primary/40 transition-colors">{step.step}</span>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <step.icon size={20} className="text-primary" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-primary/40 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
