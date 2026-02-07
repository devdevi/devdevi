import { Button } from "@/components/ui/button";
import { ArrowDown, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => (
  <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
    {/* Subtle grid background */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
    <div className="absolute top-1/4 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

    <div className="section-container relative z-10 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <p className="font-mono text-sm text-accent mb-4 tracking-wider">
          Senior Frontend Software Engineer
        </p>
        <h1 className="heading-display mb-6">
          Hi, I'm{" "}
          <span className="gradient-text">Devi</span>
        </h1>
        <p className="text-body max-w-xl mb-10 text-lg md:text-xl">
          Building scalable, high-performance web experiences with modern frontend technologies.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button variant="hero" size="lg" asChild>
            <a href="#experience">
              <ArrowDown size={16} />
              View My Experience
            </a>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <a href="https://www.linkedin.com/in/visakadevi/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
