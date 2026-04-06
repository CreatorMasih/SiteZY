import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const adminUpdates = [
  { label: "Starter Website", value: "₹29,999", status: "Published" },
  { label: "Growth Website", value: "₹54,999", status: "Published" },
  { label: "Booking Website", value: "₹39,999", status: "Updated" },
];

const LiveDemoSection = () => {
  return (
    <section id="live-demo" className="section-padding relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[320px] bg-primary/10 rounded-full blur-[140px]" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono text-primary mb-3 block">LIVE DEMO</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Fast <span className="gradient-text">Content Workflow</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Make a change in admin, and your public website reflects it instantly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bento-item"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-foreground">Admin Panel</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold">Edit</span>
            </div>

            <div className="space-y-3">
              {adminUpdates.map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.value}</p>
                  </div>
                  <span className="text-[11px] px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bento-item"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-foreground">Live Website</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold">Sync</span>
            </div>

            <div className="rounded-xl border border-border bg-muted/20 p-4">
              <div className="flex items-center gap-2 text-sm text-foreground font-semibold mb-2">
                <CheckCircle2 size={16} className="text-emerald-400" />
                Latest updates are now visible to visitors
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pricing cards, service highlights, and content blocks are updated without manual redeploy flow.
              </p>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted/20 px-3 py-1.5 text-xs text-muted-foreground">
              <span>Admin changes</span>
              <ArrowRight size={12} className="text-primary" />
              <span>Live in seconds</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemoSection;
