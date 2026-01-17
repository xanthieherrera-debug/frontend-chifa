export function About() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">
          Sabores Tradicionales
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Disfruta de la auténtica fusión de la cocina china y peruana. 
          Platos preparados con ingredientes frescos y recetas tradicionales.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <img
            src="https://images.unsplash.com/photo-1685040235380-a42a129ade4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY4NjQ1NzM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Restaurante"
            className="w-full h-64 object-cover rounded-lg"
          />
          <img
            src="https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Comida"
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
