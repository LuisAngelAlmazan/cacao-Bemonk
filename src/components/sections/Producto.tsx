import { useState } from "react";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
}

const Producto = () => {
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

  // Aquí tipamos el estado: puede ser Producto o null
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  return (
    <section id="producto" className="text-cacaoDark py-20">
      <h2 className="text-4xl font-bold mb-6 text-center">Nuestro Producto</h2>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {productos.map((producto) => (
          <div
            key={producto.id}
            onClick={() => setProductoSeleccionado(producto)}
            className="cursor-pointer rounded-lg overflow-hidden shadow-lg bg-[#5c4033] hover:shadow-2xl transition-shadow duration-300"
          >
            <img src={producto.imagen} alt={producto.nombre} className="w-full h-60 object-cover" />
            <div className="p-4 text-white">
              <h3 className="text-xl font-bold">{producto.nombre}</h3>
              <p className="text-sm">{producto.descripcion}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de producto ampliado */}
      {productoSeleccionado && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setProductoSeleccionado(null)}
        >
          <div
            className="bg-white rounded-lg overflow-hidden shadow-xl max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={productoSeleccionado.imagen}
              alt={productoSeleccionado.nombre}
              className="w-full h-80 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold">{productoSeleccionado.nombre}</h3>
              <p className="mt-2">{productoSeleccionado.descripcion}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Producto;
