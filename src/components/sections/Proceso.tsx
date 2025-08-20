const Proceso = () => {
  const pasos = [
    {
      id: 1,
      titulo: "Selección del Cacao",
      descripcion: "Elegimos granos de cacao de la más alta calidad.",
      imagen: "/proceso1.png",
    },
    {
      id: 2,
      titulo: "Tostado",
      descripcion: "Realizamos un tostado preciso para potenciar el aroma.",
      imagen: "/proceso2.png",
    },
    {
      id: 3,
      titulo: "Molido y Temperado",
      descripcion: "Molienda cuidadosa y temperado para una textura perfecta.",
      imagen: "/proceso3.png",
    },
    {
      id: 4,
      titulo: "Empaquetado",
      descripcion: "Envasamos manteniendo la frescura y pureza del chocolate.",
      imagen: "/proceso3.png",
    },
  ];

  return (
    <section
      id="proceso"
      className="py-20 bg-gradient-to-b from-white via-cream to-white text-gray-800"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">Proceso de Producción</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-4">
        {pasos.map((paso) => (
          <div
            key={paso.id}
            className="rounded-2xl p-6 bg-white shadow-md hover:shadow-xl hover:scale-105 border border-gray-100 transition-all duration-300 text-center"
          >
            <div className="w-full h-96 mx-auto mb-5 flex items-center justify-center bg-cream rounded-full shadow-inner">
              <img
                src={paso.imagen}
                alt={paso.titulo}
                className="w-full h-96 object-cover"
                loading="lazy"
              />
            </div>
            <h3 className="text-xl font-semibold mb-2">{paso.titulo}</h3>
            <p className="text-base text-gray-600">{paso.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Proceso;