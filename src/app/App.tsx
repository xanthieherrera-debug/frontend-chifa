import { useState } from "react";
import { Navigation } from "@/app/components/Navigation";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { Menu } from "@/app/components/Menu";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";
import { MenuPage } from "@/app/components/MenuPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "menu">("home");

  return (
    <div className="min-h-screen">
      {/* Pasamos setCurrentPage a la navegación para que sepa volver al Home */}
      <Navigation 
        onMenuClick={() => setCurrentPage("menu")} 
        setPage={setCurrentPage} 
      />

      {currentPage === "home" ? (
        <>
          <div id="inicio"></div> 
          <Hero onMenuClick={() => setCurrentPage("menu")} />
          <About />
          <Menu />
          <Contact /> 
          <Footer />
        </>
      ) : (
        <MenuPage onBack={() => setCurrentPage("home")} />
      )}
    </div>
  );
}