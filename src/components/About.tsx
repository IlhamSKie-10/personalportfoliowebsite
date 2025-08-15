import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Code2, Lightbulb, Users, Zap } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  const highlights = [
    {
      icon: Code2,
      title: "AI & Data Expertise",
      description:
        "Skilled in AI, machine learning, deep learning, and transforming data into actionable insights.",
    },
    {
      icon: Lightbulb,
      title: "Web Development Mastery",
      description:
        "Proficient in modern frameworks like React, TypeScript, and scalable application design.",
    },
    {
      icon: Users,
      title: "Leadership & Collaboration",
      description:
        "Experienced in leading teams, mentoring, and driving projects to success.",
    },
    {
      icon: Zap,
      title: "Event & Community Engagement",
      description:
        "Adept at organizing events, workshops, and fostering tech community growth.",
    },
  ];

  return (
    <section className="section-professional bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold text-primary mb-6"
            data-aos="fade-up"
          >
            About Me
          </h2>
          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            A curious mind with a passion for blending technology, data, and
            innovation to craft meaningful digital solutions. Dedicated to
            exploring AI, machine learning, and geospatial insights that solve
            real-world problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Professional Story */}
          <div data-aos="fade-right">
            <h3 className="text-2xl font-semibold text-primary mb-6">
              My Professional Journey
            </h3>

            <div className="space-y-6 text-lg leading-relaxed text-foreground">
              <p data-aos="fade-up" data-aos-delay="100">
                As a self-driven developer, I’ve been diving deep into the
                worlds of artificial intelligence, web development, and
                geospatial technology. My journey combines the precision of
                coding with the creativity of problem-solving, allowing me to
                turn ideas into impactful projects.
              </p>

              <p data-aos="fade-up" data-aos-delay="200">
                I specialize in Python, React, TypeScript, and modern
                data-driven web applications, with a strong interest in machine
                learning and deep learning models. I believe in writing clean,
                efficient code that not only works but inspires.
              </p>

              <p data-aos="fade-up" data-aos-delay="300">
                When I’m not building or training models, you’ll often find me
                exploring new tech stacks, experimenting with geospatial
                analysis, or sharing knowledge with the developer and data
                science communities.
              </p>
            </div>
          </div>

          {/* Highlights Grid */}
          <div
            className="grid sm:grid-cols-2 gap-6"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="card-professional p-6 hover-lift group"
                data-aos="zoom-in"
                data-aos-delay={index * 150}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors duration-300">
                    <highlight.icon className="h-6 w-6 text-accent" />
                  </div>

                  <div className="flex-1">
                    <h4 className="font-semibold text-primary mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
