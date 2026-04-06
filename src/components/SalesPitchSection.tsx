import { motion } from "framer-motion";
import { BadgeCheck, CalendarClock, Handshake, Rocket } from "lucide-react";

const process = [
  { icon: CalendarClock, title: "Discovery Call", detail: "We understand your business, audience, and goals." },
  { icon: Rocket, title: "Build & Review", detail: "You get a fast first version with focused revisions." },
  { icon: BadgeCheck, title: "Launch Ready", detail: "Performance checks, SEO setup, and mobile optimization." },
  { icon: Handshake, title: "Support", detail: "Post-launch support for updates and growth improvements." },
];

const offers = [
  {
    name: "Starter Website",
    price: "₹25k-₹40k",
    includes: "Landing page + contact flow + responsive design",
  },
  {
    name: "Business Website",
    price: "₹45k-₹85k",
    includes: "Multi-page site + lead funnels + SEO-ready structure",
  },
  {
    name: "Custom Growth Build",
    price: "Custom Quote",
    includes: "Advanced UX, integrations, and conversion optimization",
  },
];

const SalesPitchSection = () => {
  return (
    <section id="pitch" className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono text-primary mb-3 block">WORKING MODEL</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            How We Deliver <span className="gradient-text">Client-Ready Websites</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built for trust, speed, and measurable business outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="bento-item">
            <h3 className="text-lg font-bold text-foreground mb-5">Our Process</h3>
            <div className="space-y-4">
              {process.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon size={17} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-item">
            <h3 className="text-lg font-bold text-foreground mb-5">Popular Website Packages</h3>
            <div className="space-y-3">
              {offers.map((offer) => (
                <div key={offer.name} className="rounded-xl border border-border bg-muted/20 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-sm font-semibold text-foreground">{offer.name}</h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                      {offer.price}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{offer.includes}</p>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center justify-center btn-primary-glow px-5 py-2.5 rounded-lg text-sm font-semibold text-primary-foreground"
            >
              Request Proposal
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SalesPitchSection;
