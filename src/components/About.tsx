import AnimatedSection from "./AnimatedSection";

const About = () => (
  <AnimatedSection className="section-padding" >
    <div className="section-container" id="about">
      <p className="font-mono text-sm text-accent mb-3 tracking-wider">About Me</p>
      <h2 className="heading-section mb-8">Crafting Interfaces That Matter</h2>
      <div className="max-w-3xl space-y-5">
        <p className="text-body">
          I'm <strong className="text-foreground">Visaka Devi Chaves Rodriguez</strong>, a Software Engineer with 7+ years of experience
          specializing in frontend development. I'm passionate about TypeScript, UX, performance, and
          building products that deliver real business value.
        </p>
        <p className="text-body">
          Currently, I lead frontend development for the <strong className="text-foreground">Greco</strong> project at{" "}
          <strong className="text-foreground">FastTrack.ai</strong> in Malta — architecting scalable SaaS platforms
          with modern tools like Nuxt.js, Vue 3, and Vite. I thrive in cross-functional teams, working closely
          with product, design, and stakeholders.
        </p>
        <p className="text-body">
          I believe in clean code, continuous learning, Agile practices, and mentoring the next generation of
          developers. When I'm not coding, I'm exploring AI, testing strategies, and modern web technologies.
        </p>
      </div>
    </div>
  </AnimatedSection>
);

export default About;
