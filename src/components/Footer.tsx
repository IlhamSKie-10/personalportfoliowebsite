import { Separator } from "@/components/ui/separator";
import { Heart, Code2 } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Separator className="bg-white/20" />
        
        <div className="py-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="flex items-center space-x-2 text-white/80">
            <span>© {currentYear} Muhammad Ilham Hakiki.</span>
            <span>All rights reserved.</span>
          </div>
          
          {/* Made with love */}
          <div className="flex items-center space-x-2 text-white/80">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-accent fill-current animate-pulse" />
            <span>and</span>
            <Code2 className="h-4 w-4 text-accent" />
            <span>by Muhammad Ilham Hakiki</span>
          </div>
          
          {/* Quick Links */}
          <div className="flex items-center space-x-6 text-sm">
            <a 
              href="#privacy" 
              className="text-white/80 hover:text-accent transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a 
              href="#terms" 
              className="text-white/80 hover:text-accent transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
