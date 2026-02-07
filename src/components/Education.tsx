import AnimatedSection from "./AnimatedSection";
import { GraduationCap, Award } from "lucide-react";

const certPlatforms = [
  { name: "Platzi", url: "https://platzi.com" },
  { name: "Udemy", url: "https://udemy.com" },
  { name: "Frontend Masters", url: "https://frontendmasters.com" },
  { name: "Vue Mastery", url: "https://www.vuemastery.com" },
];

const Education = () => (
  <AnimatedSection className="section-padding bg-card/50">
    <div className="section-container" id="education">
      <p className="font-mono text-sm text-accent mb-3 tracking-wider">Certifications & Education</p>
      <h2 className="heading-section mb-12">Continuous Learning</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Education */}
        <div className="card-elevated">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <GraduationCap size={18} className="text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
          </div>
          <ul className="space-y-4">
            <li>
              <p className="font-medium text-foreground">Bachelor's in Computer Science</p>
              <p className="text-sm text-muted-foreground">University of the People — In Progress</p>
            </li>
            <li>
              <p className="font-medium text-foreground">Frontend Developer Bootcamp</p>
              <p className="text-sm text-muted-foreground">Laboratoria</p>
            </li>
          </ul>
        </div>

        {/* Certifications */}
        <div className="card-elevated">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Award size={18} className="text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Learning Platforms</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Actively learning frontend, testing, AI, and modern web technologies across:
          </p>
          <div className="flex flex-wrap gap-3">
            {certPlatforms.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="badge-tech"
              >
                {p.name} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </AnimatedSection>
);

export default Education;
