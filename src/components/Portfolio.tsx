import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Farm Games",
    description: "Mini game berbasis web yang menggabungkan unsur pertanian dan manajemen sumber daya.",
    technologies: ["JavaScript", "HTML5", "CSS3"],
    category: "Game",
    featured: false,
    github: "https://github.com/IlhamSKie-10/farmgames",
    demo: ""
  },
  {
    title: "Emotion Classification Using LSTM ALgoritm",
    description: "Model machine learning berbasis LSTM untuk klasifikasi emosi dari teks.",
    technologies: ["Python", "TensorFlow", "Keras"],
    category: "AI/ML",
    featured: true,
    github: "https://github.com/IlhamSKie-10/emotionclasificationLSTM",
    demo: ""
  },
  {
    title: "Predict Fruits Using Tabular Data",
    description: "Proyek AI untuk memprediksi jenis buah menggunakan Data Tabular.",
    technologies: ["Python", "Scikit-learn"],
    category: "AI/ML",
    featured: true,
    github: "https://github.com/IlhamSKie-10/predictFruits",
    demo: ""
  },
  {
    title: "Inventory Management System For Store",
    description: "Inventory Management System For Store.",
    technologies: ["C#","SQL Server"],
    category: "Desktop App",
    featured: false,
    github: "https://github.com/IlhamSKie-10/pemvis269",
    demo: ""
  },
  {
    title: "Inventori Manajemen App For BKPSDM Kota Kediri",
    description: "Aplikasi inventaris untuk pencatatan dan pengelolaan barang.",
    technologies: ["PHP", "MySQL"],
    category: "Web App",
    featured: false,
    github: "https://github.com/IlhamSKie-10/inventoriappsbkpsdm",
    demo: ""
  },
  {
    title: "To Do List",
    description: "TO Do List Apps ",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Web App",
    featured: false,
    github: "https://github.com/IlhamSKie-10/todolist",
    demo: ""
  },
  {
    title: "IlhamSKie Learn",
    description: "Learning Website.",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "Website",
    featured: false,
    github: "https://github.com/IlhamSKie-10/IlhamSKie.learn.github.io",
    demo: "https://ilhamskie-10.github.io/IlhamSKie.learn.github.io/"
  },
  {
    title: "IlhamSKie Portfolio",
    description: "Personal Portfolio Website.",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "Website",
    featured: false,
    github: "https://github.com/IlhamSKie-10/IlhamSKie.github.io",
    demo: "https://ilhamskie-10.github.io/"
  }
];

const Portfolio = () => {
  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section className="section-professional bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold text-primary mb-6 animate-fade-in-up"
            data-aos="fade-up"
          >
            Featured Work
          </h2>
          <p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            A selection of projects that showcase my expertise in building 
            innovative digital solutions
          </p>
        </div>
        
        {/* Featured Projects */}
        <div className="mb-16">
          <h3 
            className="text-2xl font-semibold text-primary mb-8 animate-fade-in-left"
            data-aos="fade-right"
          >
            Featured Projects
          </h3>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card 
                key={index}
                data-aos="zoom-in-up"
                data-aos-delay={index * 150}
                className="card-professional p-8 hover-lift group overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className="mb-4">
                    {project.category}
                  </Badge>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.github && (
                      <Button size="sm" variant="ghost" className="hover:bg-accent/10" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button size="sm" variant="ghost" className="hover:bg-accent/10" asChild>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                
                <h4 className="text-xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h4>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="outline"
                      className="px-2 py-1 text-xs border-accent/30 hover:border-accent hover:bg-accent/10 transition-colors duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Other Projects */}
        <div className="animate-fade-in-up">
          <h3 
            className="text-2xl font-semibold text-primary mb-8"
            data-aos="fade-right"
          >
            Other Notable Projects
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card 
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="card-professional p-6 hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                  <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.github && (
                      <Button size="sm" variant="ghost" className="p-1 h-8 w-8" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-3 w-3" />
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button size="sm" variant="ghost" className="p-1 h-8 w-8" asChild>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                
                <h4 className="font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h4>
                
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="outline"
                      className="px-2 py-0.5 text-xs border-accent/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="px-2 py-0.5 text-xs border-accent/20">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        {/* View More CTA */}
        <div 
          className="text-center mt-12 animate-fade-in-up"
          data-aos="fade-up"
        >
          <Button className="btn-outline-hero" asChild>
            <a 
              href="https://github.com/IlhamSKie-10" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
