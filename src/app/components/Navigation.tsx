import { Menu, X } from "lucide-react";
import { useState } from "react";

interface NavigationProps {
  onMenuClick: () => void;
  setPage: (page: "home" | "menu") => void;
}

export function Navigation({ onMenuClick, setPage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Función mágica para navegar y scrollear
  const handleNav = (targetId: string) => {
    setIsOpen(false);
    setPage("home"); // Asegura que volvemos a la home si estábamos en menú

    // Pequeño delay para que React renderice la sección antes de buscar el ID
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav("inicio")} className="text-xl text-amber-400 font-bold">
            Chifa Restaurant
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => handleNav("inicio")} className="text-white hover:text-amber-400 transition-colors">
              Inicio
            </button>
            <button
              onClick={() => { setIsOpen(false); onMenuClick(); }}
              className="text-white hover:text-amber-400 transition-colors"
            >
              Menú
            </button>
            <button onClick={() => handleNav("contacto")} className="text-white hover:text-amber-400 transition-colors">
              Contacto
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-white/10 bg-black/90 px-4">
            <button onClick={() => handleNav("inicio")} className="block text-white w-full text-left">
              Inicio
            </button>
            <button
              onClick={() => { setIsOpen(false); onMenuClick(); }}
              className="block text-white w-full text-left"
            >
              Menú
            </button>
            <button onClick={() => handleNav("contacto")} className="block text-white w-full text-left pb-2">
              Contacto
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}