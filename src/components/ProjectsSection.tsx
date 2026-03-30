import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Catalog",
    category: "Retail",
    description: "A product catalog with 500+ items managed entirely through Google Sheets with real-time pricing updates.",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    title: "Restaurant Menu",
    category: "Food & Beverage",
    description: "Dynamic menu with daily specials, dietary filters, and availability status updated from a single sheet.",
    gradient: "from-neon-cyan/20 to-primary/20",
  },
  {
    title: "Real Estate Listings",
    category: "Property",
    description: "Property listings with filters, image galleries, and pricing — all managed through spreadsheets.",
    gradient: "from-accent/20 to-neon-cyan/20",
  },
  {
    title: "Event Directory",
    category: "Events",
    description: "An events platform with schedules, speakers, and tickets managed from Google Sheets with live updates.",
    gradient: "from-primary/20 to-neon-cyan/20",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">PROJECTS</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Built with <span className="gradient-text">SheetSync</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Real-world projects powered by Google Sheets as a dynamic backend.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bento-item group cursor-pointer"
            >
              <div className={`w-full h-40 rounded-xl bg-gradient-to-br ${project.gradient} mb-4 flex items-center justify-center`}>
                <span className="text-4xl opacity-50 group-hover:opacity-80 transition-opacity">🌐</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-primary">{project.category}</span>
                <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
