import { useState, useEffect } from "react";

const Inicio = () => {
  const imagenes = [
    "/navbar.png",
    "/publicidad1.jpg",
    "/publicidad2.jpg",
    "/publicidad3.png",
  ];

  const [indice, setIndice] = useState(0);

  const siguiente = () => {
    setIndice((prev) => (prev + 1) % imagenes.length);
  };

  const anterior = () => {
    setIndice((prev) => (prev - 1 + imagenes.length) % imagenes.length);
  };

  useEffect(() => {
    const intervalo = setInterval(siguiente, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <section
      className="relative mx-auto my-8 rounded-lg shadow-lg overflow-hidden"
      style={{ width: "95vw", maxWidth: "1600px", height: "700px" }}
    >
      {/* Imagen activa */}
      <img
        src={imagenes[indice]}
        alt={`Slide ${indice + 1}`}
        className="w-full h-full object-cover transition-all duration-700"
      />

      {/* Flecha izquierda */}
      <button
        onClick={anterior}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Flecha derecha */}
      <button
        onClick={siguiente}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {imagenes.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndice(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              indice === i ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Inicio;
