import { Mail, Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="section-padding border-t border-border" id="contact">
    <div className="section-container text-center">
      <p className="font-mono text-sm text-accent mb-3 tracking-wider">Get In Touch</p>
      <h2 className="heading-section mb-4">Let's build something impactful together.</h2>
      <p className="text-body mb-8 max-w-md mx-auto">
        I'm always open to discussing new opportunities, interesting projects, or just connecting.
      </p>
      <div className="flex justify-center gap-6 mb-12">
        <a
          href="mailto:visaka.devi.dev@gmail.com"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <Mail size={16} />
          visaka.devi.dev@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/visakadevi/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <Linkedin size={16} />
          LinkedIn
        </a>
      </div>
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} Devi Dev. Built with passion and modern web technologies.
      </p>
    </div>
  </footer>
);

export default Footer;
