import { ArrowRight } from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface HeroProps {
  onMenuClick: () => void;
}

export function Hero({ onMenuClick }: HeroProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1695864529372-9c9901fcb66f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwcGVydXZpYW4lMjBmb29kfGVufDF8fHx8MTc2ODU3NTQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Comida chifa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-7xl text-white">
            Chifa Restaurant
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200">
            Auténtica cocina chino-peruana
          </p>

          <div className="pt-4">
            <Button 
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600 text-black px-8"
              onClick={onMenuClick}
            >
              Ver Menú
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}