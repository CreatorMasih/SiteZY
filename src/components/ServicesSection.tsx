import { motion } from "framer-motion";
import { LayoutGrid, ShoppingCart, BarChart3, Palette, Shield } from "lucide-react";

const services = [
  {
    icon: LayoutGrid,
    title: "Dynamic Websites",
    description: "Fully responsive websites that are easy to maintain, update, and scale with your business.",
    featured: true,
  },
  {
    icon: ShoppingCart,
    title: "Product Catalogs",
    description: "Showcase products, pricing, and offers with clean layouts designed to convert visitors.",
    featured: false,
  },
  {
    icon: BarChart3,
    title: "Dashboard Portals",
    description: "Business dashboards with clear data visualization and action-focused user experience.",
    featured: false,
  },
  {
    icon: Palette,
    title: "Custom UI/UX Design",
    description: "Premium, bespoke designs tailored to your brand with glassmorphism, animations, and modern aesthetics.",
    featured: false,
  },
  {
    icon: Shield,
    title: "Maintenance & Support",
    description: "Ongoing support, performance monitoring, and updates to keep your website running flawlessly.",
    featured: false,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">SERVICES</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            What We <span className="gradient-text">Build</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Comprehensive web solutions crafted to generate leads and improve trust.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`bento-item group ${service.featured ? "md:col-span-2 lg:col-span-1 gradient-border" : ""}`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                service.featured ? "bg-primary/20" : "bg-muted"
              }`}>
                <service.icon size={22} className={service.featured ? "text-primary" : "text-muted-foreground group-hover:text-primary transition-colors"} />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
