const menuItems = [
  {
    id: 1,
    name: "Arroz Chaufa",
    description: "Arroz frito con pollo, huevo y verduras",
    price: "S/ 25",
    image: "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Wantán Frito",
    description: "Wontons crujientes con salsa agridulce",
    price: "S/ 22",
    image: "https://images.unsplash.com/photo-1595424265370-3e02d3e6c10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW0lMjBzdW0lMjBkdW1wbGluZ3N8ZW58MXx8fHwxNzY4NjU5MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Sopa Wantán",
    description: "Sopa con wontons y verduras frescas",
    price: "S/ 20",
    image: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b250b24lMjBzb3VwJTIwbm9vZGxlc3xlbnwxfHx8fDE3Njg2NTkzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Tallarín Saltado",
    description: "Fideos salteados con carne y vegetales",
    price: "S/ 28",
    image: "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function Menu() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            Nuestro Menú
          </h2>
          <p className="text-gray-600">
            Platos tradicionales preparados con los mejores ingredientes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl text-gray-900">{item.name}</h3>
                  <span className="text-lg text-amber-600">{item.price}</span>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
