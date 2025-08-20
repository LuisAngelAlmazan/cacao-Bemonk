import { useState, useEffect, useRef } from "react";

const imagenes = [
  "/navbar.png",
  "/publicidad1.jpg",
  "/publicidad2.jpg",
  "/publicidad3.png",
];

const Inicio = () => {
  const [indice, setIndice] = useState(0);
  const [fade, setFade] = useState(true);
  const intervaloRef = useRef<number | null>(null);

  useEffect(() => {
    intervaloRef.current = window.setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndice((prev) => (prev + 1) % imagenes.length);
        setFade(true);
      }, 250);
    }, 5000);

    return () => {
      if (intervaloRef.current) clearInterval(intervaloRef.current);
    };
  }, []);

  const pausar = () => {
    if (intervaloRef.current) clearInterval(intervaloRef.current);
  };
  const reanudar = () => {
    if (intervaloRef.current) clearInterval(intervaloRef.current);
    intervaloRef.current = window.setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndice((prev) => (prev + 1) % imagenes.length);
        setFade(true);
      }, 250);
    }, 5000);
  };

  const cambiarImagen = (nuevoIndice: number) => {
    setFade(false);
    setTimeout(() => {
      setIndice(nuevoIndice);
      setFade(true);
    }, 250);
  };

  return (
    <section
      className="relative mx-auto mt-20 rounded-xl shadow-2xl overflow-hidden border-4 border-yellow-900 bg-gradient-to-tr from-yellow-100 via-yellow-400 to-yellow-900"
      style={{
        width: "100%",
        maxWidth: "900px",
        aspectRatio: "16/9",
      }}
      onMouseEnter={pausar}
      onMouseLeave={reanudar}
    >
      <img
        src={imagenes[indice]}
        alt={`Slide ${indice + 1}`}
        className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
        loading="lazy"
        style={{
          objectFit: "contain",
          objectPosition: "center",
          background: "#e2b97b",
        }}
      />

      <button
        onClick={() => cambiarImagen((indice - 1 + imagenes.length) % imagenes.length)}
        aria-label="Anterior"
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-yellow-900/70 hover:bg-yellow-800 text-white p-3 rounded-full shadow-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 22 8 12 18 2" />
        </svg>
      </button>
      <button
        onClick={() => cambiarImagen((indice + 1) % imagenes.length)}
        aria-label="Siguiente"
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-yellow-900/70 hover:bg-yellow-800 text-white p-3 rounded-full shadow-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="10 22 20 12 10 2" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {imagenes.map((_, i) => (
          <button
            key={i}
            onClick={() => cambiarImagen(i)}
            className={`w-4 h-4 rounded-full border-2 border-yellow-800 shadow ${indice === i ? "bg-yellow-500 scale-125" : "bg-white/50"}`}
            aria-label={`Ir a la imagen ${i + 1}`}
            tabIndex={0}
            style={{
              transition: "all 0.2s cubic-bezier(.8,.5,.2,1.4)",
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Inicio;