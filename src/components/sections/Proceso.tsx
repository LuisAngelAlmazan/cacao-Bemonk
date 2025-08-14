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
      imagen: "/proceso4.png",
    },
  ];

  return (
    <section id="proceso" className="text-cacaoDark py-20">
      <h2 className="text-4xl font-bold mb-12 text-center">Proceso de Producción</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {pasos.map((paso) => (
          <div
            key={paso.id}
            className="bg-cacaoLight/10 rounded-xl p-6 shadow-md hover:shadow-lg hover:bg-cacaoLight/20 transition duration-300 text-center"
          >
            <div className="w-32 h-32 mx-auto mb-4"> {/* Aumentamos de w-20 h-20 a w-32 h-32 */}
              <img
                src={paso.imagen}
                alt={paso.titulo}
                className="w-full h-full object-contain"
              />
            </div>
            <h3 className="text-xl font-semibold mb-2">{paso.titulo}</h3>
            <p className="text-base text-cacaoLight">{paso.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Proceso;
