import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone } from "lucide-react";

type ContactFormData = {
  name: string;
  email: string;
  businessType: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  businessType: "",
  projectType: "",
  budgetRange: "",
  timeline: "",
  message: "",
};

const ContactSection = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const appsScriptUrl = "https://script.google.com/macros/s/AKfycbyrnRYADqd9E2o4Pon_uOeozj8AjuharS3K61Wmy5fS3wrYxNr3H7UgQIzP-G2MYgmS/exec";
  const primaryPhoneDisplay = "7002447478";
  const secondaryPhoneDisplay = "6264514759";
  const primaryPhoneDial = "+917002447478";
  const secondaryPhoneDial = "+916264514759";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      setIsSubmitting(true);

      const formPayload = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        businessType: formData.businessType || "Not specified",
        projectType: formData.projectType || "Not specified",
        budgetRange: formData.budgetRange || "Not specified",
        timeline: formData.timeline || "Not specified",
        message: formData.message,
        source: window.location.href,
      });

      await fetch(appsScriptUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: formPayload.toString(),
        mode: "no-cors",
      });

      setSubmitted(true);
      setFormData(initialFormData);
      setTimeout(() => setSubmitted(false), 3500);
    } catch {
      setErrorMessage("Direct send failed. Please dubara try karein.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-primary mb-3 block">CONTACT</span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Let's <span className="gradient-text">Talk</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Tell us about your project. Our team will get back with plan, timeline and pricing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bento-item space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Call Us Directly</div>
                  <div className="text-sm font-medium text-foreground">Tap any button to call now</div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <a
                  href={`tel:${primaryPhoneDial}`}
                  className="inline-flex items-center justify-between rounded-lg px-4 py-3 btn-primary-glow text-primary-foreground text-sm font-semibold"
                >
                  <span>Call Khalil</span>
                  <span>{primaryPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:${secondaryPhoneDial}`}
                  className="inline-flex items-center justify-between rounded-lg px-4 py-3 btn-primary-glow text-primary-foreground text-sm font-semibold"
                >
                  <span>Call Pratik</span>
                  <span>{secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bento-item space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <input
              type="text"
              name="businessType"
              placeholder="Business Type (e.g., Restaurant, Real Estate, Agency)"
              value={formData.businessType}
              onChange={handleChange}
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
            />
            <input
              type="text"
              name="projectType"
              placeholder="Project Type (e.g., E-Commerce, Portfolio)"
              value={formData.projectType}
              onChange={handleChange}
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                name="budgetRange"
                value={formData.budgetRange}
                onChange={handleChange}
                className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50 transition-colors"
              >
                <option value="">Select Budget Range</option>
                <option value="Below 30k">Below 30k</option>
                <option value="30k - 60k">30k - 60k</option>
                <option value="60k - 1L">60k - 1L</option>
                <option value="1L+">1L+</option>
              </select>
              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50 transition-colors"
              >
                <option value="">Select Timeline</option>
                <option value="ASAP">ASAP</option>
                <option value="Within 2 Weeks">Within 2 Weeks</option>
                <option value="Within 1 Month">Within 1 Month</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
            <textarea
              name="message"
              placeholder="Tell us about your project..."
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors resize-none"
            />
            {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary-glow px-6 py-3.5 rounded-xl text-base font-semibold text-primary-foreground flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>Sending...</>
              ) : submitted ? (
                <>Sent</>
              ) : (
                <>Send Message <Send size={16} /></>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
