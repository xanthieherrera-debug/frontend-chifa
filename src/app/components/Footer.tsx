export function Footer() {
  return (
    <footer className="bg-black text-white py-8 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-xl mb-2 text-amber-400">Chifa Restaurant</h3>
        <p className="text-gray-400 text-sm mb-4">
          Cocina chino-peruana auténtica
        </p>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Chifa Restaurant. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
