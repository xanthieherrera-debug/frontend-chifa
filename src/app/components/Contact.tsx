export function Contact() {
  return (
    <section id="contacto" className="py-16 px-4 bg-gray-900 text-white scroll-mt-16">
      {/* scroll-mt-16 evita que el menú fijo tape el título al llegar */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 font-bold">Visítanos</h2>
          <p className="text-gray-300">Estamos listos para atenderte</p>
        </div>
        {/* ... resto de tu código de contacto (iconos, etc) ... */}
      </div>
    </section>
  );
}