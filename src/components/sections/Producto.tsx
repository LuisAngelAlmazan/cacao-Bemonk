import { useState, useEffect } from "react";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
}

const productos: Producto[] = [
  {
    id: 1,
    nombre: "Chocolate Clásico",
    descripcion: "El sabor puro del cacao 100% natural.",
    imagen: "/producto1.png",
  },
  {
    id: 2,
    nombre: "Chocolate Amargo",
    descripcion: "Intenso y saludable, sin azúcar añadida.",
    imagen: "/producto2.png",
  },
  {
    id: 3,
    nombre: "Chocolate con Almendras",
    descripcion: "Crujientes almendras con cacao puro.",
    imagen: "/producto3.png",
  },
];

const Producto = () => {
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  // Cerrar modal con Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProductoSeleccionado(null);
    };
    if (productoSeleccionado) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [productoSeleccionado]);

  return (
    <section id="producto" className="py-20 bg-gradient-to-b from-white via-cream to-white">
      <h2 className="text-4xl font-bold mb-10 text-center text-gray-700">Nuestro Producto</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {productos.map((producto) => (
          <button
            key={producto.id}
            onClick={() => setProductoSeleccionado(producto)}
            className="rounded-2xl overflow-hidden shadow-md bg-[#f9f6f2] hover:shadow-xl hover:scale-105 transition-all duration-300 outline-none"
            tabIndex={0}
            aria-label={`Ver detalles de ${producto.nombre}`}
          >
            <img src={producto.imagen} alt={producto.nombre} className="w-full h-56 object-cover" loading="lazy" />
            <div className="p-4 text-gray-800">
              <h3 className="text-xl font-bold mb-2">{producto.nombre}</h3>
              <p className="text-sm">{producto.descripcion}</p>
            </div>
          </button>
        ))}
      </div>
      {productoSeleccionado && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setProductoSeleccionado(null)}
          aria-modal="true"
          role="dialog"
        >
          <div
            className="bg-white rounded-2xl overflow-hidden shadow-2xl max-w-md w-full animate-fadeIn relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 bg-gray-200 hover:bg-gray-400 text-gray-600 rounded-full p-2 transition"
              aria-label="Cerrar"
              onClick={() => setProductoSeleccionado(null)}
            >
              <svg width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <img
              src={productoSeleccionado.imagen}
              alt={productoSeleccionado.nombre}
              className="w-full h-64 object-cover"
              loading="lazy"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-700">{productoSeleccionado.nombre}</h3>
              <p className="mt-2 text-gray-600">{productoSeleccionado.descripcion}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Producto;