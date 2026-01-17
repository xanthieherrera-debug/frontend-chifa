import { ArrowLeft } from "lucide-react";
import { Button } from "@/app/components/ui/button";

const menuCategories = [
  {
    category: "Entradas",
    items: [
      {
        id: 1,
        name: "Wantán Frito",
        description: "Deliciosos wontons crujientes rellenos de cerdo y camarones, acompañados con salsa agridulce de tamarindo",
        price: "S/ 22",
        image: "https://images.unsplash.com/photo-1595424265370-3e02d3e6c10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW0lMjBzdW0lMjBkdW1wbGluZ3N8ZW58MXx8fHwxNzY4NjU5MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 2,
        name: "Chicharrón de Pollo",
        description: "Trozos de pollo marinado en especias orientales, fritos hasta quedar dorados y crujientes",
        price: "S/ 24",
        image: "https://images.unsplash.com/photo-1695864529372-9c9901fcb66f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwcGVydXZpYW4lMjBmb29kfGVufDF8fHx8MTc2ODU3NTQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 3,
        name: "Lumpia (2 unidades)",
        description: "Rollitos primavera rellenos de vegetales frescos y carne, servidos con salsa de soya dulce",
        price: "S/ 18",
        image: "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
    ],
  },
  {
    category: "Sopas",
    items: [
      {
        id: 4,
        name: "Sopa Wantán",
        description: "Caldo de pollo con wontons rellenos, col china, cebolla china y un toque de jengibre fresco",
        price: "S/ 20",
        image: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b250b24lMjBzb3VwJTIwbm9vZGxlc3xlbnwxfHx8fDE3Njg2NTkzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 5,
        name: "Sopa Min Pao",
        description: "Sopa especial con fideos, pollo, camarones, verduras y huevo en caldo concentrado",
        price: "S/ 26",
        image: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b250b24lMjBzb3VwJTIwbm9vZGxlc3xlbnwxfHx8fDE3Njg2NTkzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
    ],
  },
  {
    category: "Arroces",
    items: [
      {
        id: 6,
        name: "Arroz Chaufa de Pollo",
        description: "Arroz frito al wok con pollo, huevo, cebolla china, kión y salsa de soya",
        price: "S/ 25",
        image: "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 7,
        name: "Arroz Chaufa Especial",
        description: "Arroz frito con pollo, carne de res, camarones, huevo y verduras al wok con especias orientales",
        price: "S/ 32",
        image: "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 8,
        name: "Arroz Chaufa de Mariscos",
        description: "Arroz frito con camarones, calamar, pulpo, huevo y verduras salteadas al wok",
        price: "S/ 35",
        image: "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
    ],
  },
  {
    category: "Tallarines",
    items: [
      {
        id: 9,
        name: "Tallarín Saltado de Pollo",
        description: "Fideos salteados al wok con pollo, cebolla, tomate, pimiento y cebolla china en salsa especial",
        price: "S/ 26",
        image: "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 10,
        name: "Tallarín Saltado de Carne",
        description: "Fideos salteados con carne de res, vegetales frescos y salsa de ostión al wok",
        price: "S/ 28",
        image: "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 11,
        name: "Tallarín Saltado Especial",
        description: "Fideos salteados con pollo, carne, camarones y vegetales en salsa agridulce de la casa",
        price: "S/ 34",
        image: "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
    ],
  },
  {
    category: "Platos Especiales",
    items: [
      {
        id: 12,
        name: "Pollo Chi Jau Kay",
        description: "Pollo marinado en especias orientales, frito y bañado en salsa agridulce con vegetales",
        price: "S/ 30",
        image: "https://images.unsplash.com/photo-1695864529372-9c9901fcb66f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwcGVydXZpYW4lMjBmb29kfGVufDF8fHx8MTc2ODU3NTQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 13,
        name: "Aeropuerto",
        description: "Combinación de arroz chaufa y tallarín saltado con pollo, carne o mariscos al estilo chifa",
        price: "S/ 36",
        image: "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
      {
        id: 14,
        name: "Kam Lu Wantán",
        description: "Wontons fritos cubiertos con salsa agridulce, piña, vegetales y carnes variadas",
        price: "S/ 32",
        image: "https://images.unsplash.com/photo-1595424265370-3e02d3e6c10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW0lMjBzdW0lMjBkdW1wbGluZ3N8ZW58MXx8fHwxNzY4NjU5MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      },
    ],
  },
];

interface MenuPageProps {
  onBack: () => void;
}

export function MenuPage({ onBack }: MenuPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Button
            variant="ghost"
            className="text-white hover:text-amber-400 mb-6 -ml-2"
            onClick={onBack}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al inicio
          </Button>
          <h1 className="text-4xl md:text-5xl mb-4">Nuestro Menú</h1>
          <p className="text-gray-300 text-lg">
            Descubre nuestra variedad de platos tradicionales chifa
          </p>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {menuCategories.map((category, index) => (
          <div key={index} className="mb-16">
            <h2 className="text-3xl mb-8 text-gray-900 border-b-2 border-amber-500 pb-3 inline-block">
              {category.category}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl text-gray-900">{item.name}</h3>
                      <span className="text-xl text-amber-600 ml-2">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="bg-amber-50 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700">
            <span className="text-amber-600">Nota:</span> Todos nuestros platos son preparados al momento con ingredientes frescos.
            Los precios incluyen IGV. Disponemos de opciones vegetarianas, consulte con nuestro personal.
          </p>
        </div>
      </div>
    </div>
  );
}
