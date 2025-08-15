import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Mail } from "lucide-react";
import heroBg from "@/assets/4127298.jpg";

export default function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // animasi hanya sekali
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Professional workspace background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary-light/80" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 text-center px-6 md:px-12 max-w-5xl mx-auto"
        data-aos="fade-up"
      >
        <h1 className="text-hero text-white mb-6">
          Muhammad
          <span className="block text-accent">Ilham Hakiki</span>
        </h1>

        <p className="text-subhero text-white/90 mb-4 max-w-3xl mx-auto">
          Machine Learning Enthusiast, Web Solutions Engineer & GeoTech Innovator
        </p>

        <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Crafting intelligent solutions at the intersection of AI, web
          development, and geospatial technology. Specializing in Machine
          Learning, Python, and data-driven web applications.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button
            className="btn-hero group"
            onClick={() =>
              (window.location.href =
                "mailto:ilhamhakiki2304@gmail.com?subject=Let's Connect&body=Hi Ilham, I would like to discuss potential opportunities...")
            }
          >
            <Mail className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
            Let's Connect
          </Button>

          <Button
            className="btn-outline-hero group"
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/CV_muhammadilhamhakiki.pdf";
              link.download = "CV_MuhammadIlhamHakiki.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
            Download Resume
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <ArrowDown className="h-8 w-8 text-accent mx-auto cursor-pointer hover:scale-110 transition-transform duration-300" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-accent-light/10 rounded-full blur-2xl animate-pulse delay-1000" />
    </section>
  );
}
