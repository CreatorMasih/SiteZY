const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg btn-primary-glow flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">S</span>
            </div>
            <span className="text-sm font-bold text-foreground">SheetSync Studio</span>
          </div>

          <div className="flex items-center gap-6">
            {["How It Works", "Services", "Projects", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            © 2026 SheetSync Studio · Powered by Chai & Late Night Coding ☕💻
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
