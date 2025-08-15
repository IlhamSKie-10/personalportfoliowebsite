import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Database,
  BrainCircuit,
  Users,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Skills = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const skillCategories = [
    {
      icon: BrainCircuit,
      title: "AI & Data Science",
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "TensorFlow",
        "Deep Learning",
        "Data Visualization",
      ],
      color: "bg-yellow-500/10 text-yellow-600",
    },
    {
      icon: Code2,
      title: "Frontend Development",
      skills: ["React", "TypeScript", "HTML5", "CSS3"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Database,
      title: "Backend & Databases",
      skills: ["Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: Users,
      title: "Event & Collaboration",
      skills: [
        "Leadership",
        "Event Handling",
        "Notion",
        "Microsoft Teams",
        "Slack",
      ],
      color: "bg-pink-500/10 text-pink-600",
    },
  ];

  const tools = [
    "VS Code",
    "Git",
    "GitHub",
    "Postman",
    "Jira",
    "Slack",
    "Notion",
    "Microsoft Teams",
    "Vercel",
    "Netlify",
    "Firebase",
  ];

  return (
    <section className="section-professional">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-primary mb-6"
            data-aos="fade-up"
          >
            Skills & Expertise
          </h2>
          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Combining AI, data science, and modern web technologies to create
            impactful solutions
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="card-professional p-8 hover-lift group"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div className="flex items-center mb-6">
                <div
                  className={`p-3 rounded-lg mr-4 ${category.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <category.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-primary">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="px-3 py-1 text-sm hover-glow cursor-default"
                    data-aos="zoom-in"
                    data-aos-delay={index * 150 + skillIndex * 50}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Tools & Technologies */}
        <div className="text-center" data-aos="fade-up">
          <h3 className="text-2xl font-semibold text-primary mb-8">
            Tools & Technologies
          </h3>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {tools.map((tool, index) => (
              <Badge
                key={index}
                variant="outline"
                className="px-4 py-2 text-sm border-accent/30 text-primary hover:border-accent hover:bg-accent/10 transition-colors duration-300 cursor-default"
                data-aos="zoom-in"
                data-aos-delay={index * 50}
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>

        {/* Experience Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {[
            { number: "2+", label: "Years in AI & Data" },
            { number: "10+", label: "Projects Completed" },
            { number: "15+", label: "Events Organized" },
            { number: "100%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
