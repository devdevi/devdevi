import AnimatedSection from "./AnimatedSection";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Senior Software Developer",
    company: "FastTrack.ai",
    location: "Malta",
    highlights: [
      "Lead frontend development for the Greco SaaS project",
      "Defined frontend architecture using Nuxt.js, Vue 3, TypeScript, and Vite",
      "Improved platform performance from 35% to 70%",
      "Built dashboards, integrated APIs, implemented unit testing with Vitest",
      "Collaborated closely with product, design, and stakeholders",
    ],
  },
  {
    role: "Software Engineer",
    company: "Leniolabs",
    location: "Chile",
    highlights: [
      "Developed microservices and admin platforms",
      "Worked with React, Redux, Node.js, and MongoDB",
      "Improved internal workflows and system efficiency",
    ],
  },
  {
    role: "Software Developer",
    company: "Consorcio Seguros",
    location: "Chile",
    highlights: [
      "Built B2B financial and insurance platforms",
      "Used Vue.js, Python, FastAPI, and AWS",
      "Focused on automation and UX improvements",
    ],
  },
  {
    role: "Application Software Developer",
    company: "Entel",
    location: "Chile",
    highlights: [
      "Developed Cyber Intelligence platforms",
      "Worked with Vue, Python, and Django",
      "Built dashboards and data-driven tools",
    ],
  },
];

const Experience = () => (
  <AnimatedSection className="section-padding bg-card/50">
    <div className="section-container" id="experience">
      <p className="font-mono text-sm text-accent mb-3 tracking-wider">Experience</p>
      <h2 className="heading-section mb-12">Where I've Made an Impact</h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border hidden md:block" />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="flex gap-6 group">
              {/* Timeline dot */}
              <div className="hidden md:flex flex-col items-center pt-1">
                <div className="w-10 h-10 rounded-full bg-secondary border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors duration-300">
                  <Briefcase size={16} className="text-muted-foreground group-hover:text-accent-foreground transition-colors duration-300" />
                </div>
              </div>

              {/* Card */}
              <div className="card-elevated flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground mt-1 sm:mt-0">{exp.location}</span>
                </div>
                <ul className="space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </AnimatedSection>
);

export default Experience;
