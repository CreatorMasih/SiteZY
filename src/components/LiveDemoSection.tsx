import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Edit3, Eye, ArrowRight, Check } from "lucide-react";

const initialProducts = [
  { id: 1, name: "Wireless Earbuds", price: "$79.99", status: "In Stock", category: "Electronics" },
  { id: 2, name: "Laptop Stand", price: "$49.99", status: "In Stock", category: "Accessories" },
  { id: 3, name: "USB-C Hub", price: "$34.99", status: "Low Stock", category: "Electronics" },
  { id: 4, name: "Desk Lamp", price: "$59.99", status: "In Stock", category: "Home" },
  { id: 5, name: "Webcam HD", price: "$89.99", status: "Out of Stock", category: "Electronics" },
];

const LiveDemoSection = () => {
  const [products, setProducts] = useState(initialProducts);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(initialProducts.map((p) => p.category)))];

  const handleEdit = (id: number, currentPrice: string) => {
    setEditingId(id);
    setEditValue(currentPrice);
  };

  const handleSave = (id: number) => {
    setSyncing(true);
    setTimeout(() => {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, price: editValue } : p))
      );
      setEditingId(null);
      setSyncing(false);
    }, 800);
  };

  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="live-demo" className="section-padding relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">LIVE DEMO</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            See the <span className="gradient-text">Magic</span> in Action
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Edit prices in the "spreadsheet" and watch them update on the "website" in real-time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Spreadsheet side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bento-item !p-0 overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">product-catalog.gsheet</span>
              <Edit3 size={12} className="text-muted-foreground ml-auto" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/20">
                    <th className="text-left px-4 py-2 text-xs font-mono text-muted-foreground">Product</th>
                    <th className="text-left px-4 py-2 text-xs font-mono text-muted-foreground">Price</th>
                    <th className="text-left px-4 py-2 text-xs font-mono text-muted-foreground">Status</th>
                    <th className="px-4 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-border/50 hover:bg-muted/10 transition-colors">
                      <td className="px-4 py-2.5 text-foreground font-medium">{product.name}</td>
                      <td className="px-4 py-2.5">
                        {editingId === product.id ? (
                          <input
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="bg-primary/10 border border-primary/30 rounded px-2 py-0.5 text-primary font-mono text-sm w-24 outline-none"
                            autoFocus
                          />
                        ) : (
                          <span className="font-mono text-neon-cyan">{product.price}</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          product.status === "In Stock" ? "bg-green-500/10 text-green-400" :
                          product.status === "Low Stock" ? "bg-yellow-500/10 text-yellow-400" :
                          "bg-destructive/10 text-destructive"
                        }`}>
                          {product.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        {editingId === product.id ? (
                          <button onClick={() => handleSave(product.id)} className="text-xs btn-primary-glow px-3 py-1 rounded text-primary-foreground font-semibold">
                            {syncing ? "Syncing..." : "Save"}
                          </button>
                        ) : (
                          <button onClick={() => handleEdit(product.id, product.price)} className="text-xs text-muted-foreground hover:text-primary transition-colors">
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Website preview side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bento-item !p-0 overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">yourstore.com/products</span>
              <Eye size={12} className="text-muted-foreground ml-auto" />
            </div>

            <div className="p-4">
              {/* Filter */}
              <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap transition-all ${
                      filter === cat
                        ? "btn-primary-glow text-primary-foreground font-semibold"
                        : "glass text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="popLayout">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filtered.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="glass rounded-xl p-4 group hover:border-primary/20 transition-all"
                    >
                      <div className="w-full h-20 rounded-lg bg-muted/30 mb-3 flex items-center justify-center">
                        <span className="text-2xl">📦</span>
                      </div>
                      <h4 className="text-sm font-semibold text-foreground">{product.name}</h4>
                      <div className="flex items-center justify-between mt-2">
                        <motion.span
                          key={product.price}
                          initial={{ scale: 1.3, color: "hsl(217, 91%, 60%)" }}
                          animate={{ scale: 1, color: "hsl(190, 95%, 60%)" }}
                          className="text-lg font-bold font-mono"
                        >
                          {product.price}
                        </motion.span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                          product.status === "In Stock" ? "bg-green-500/10 text-green-400" :
                          product.status === "Low Stock" ? "bg-yellow-500/10 text-yellow-400" :
                          "bg-destructive/10 text-destructive"
                        }`}>
                          {product.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Arrow connector */}
        <div className="hidden lg:flex items-center justify-center -mt-[280px] mb-[220px] relative z-20">
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 glass rounded-full px-4 py-2"
          >
            <Check size={14} className="text-green-400" />
            <span className="text-xs font-mono text-muted-foreground">Auto-synced</span>
            <ArrowRight size={14} className="text-primary" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemoSection;
