import AnimatedSection from "./AnimatedSection";

const categories = [
  {
    title: "Frontend",
    items: ["Nuxt.js", "Vue.js", "Vue 3", "Composition API", "React", "Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind", "Bootstrap", "Vuetify"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Python", "FastAPI", "Django"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Vite", "Vitest", "Jest", "Pinia", "Redux", "Sentry", "Netlify", "Figma", "Postman", "ClickUp"],
  },
  {
    title: "Cloud & Integrations",
    items: ["AWS", "Microsoft Account Manager", "Google Account Manager"],
  },
  {
    title: "Methodologies",
    items: ["Agile", "Scrum"],
  },
];

const TechStack = () => (
  <AnimatedSection className="section-padding">
    <div className="section-container" id="tech">
      <p className="font-mono text-sm text-accent mb-3 tracking-wider">Tech Stack</p>
      <h2 className="heading-section mb-12">Technologies I Work With</h2>

      <div className="space-y-10">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">{cat.title}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span key={item} className="badge-tech">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </AnimatedSection>
);

export default TechStack;
