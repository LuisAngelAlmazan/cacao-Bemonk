import { useState } from "react";

const Contacto = () => {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3000);
  };

  return (
    <section id="contacto" className="text-cacaoDark py-20">
      <h2 className="text-4xl font-bold mb-6 text-center">Contacto</h2>
      <form
        className="max-w-xl mx-auto flex flex-col space-y-4"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Nombre"
          required
          className="border border-cacaoLight rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cacaoDark"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          required
          className="border border-cacaoLight rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cacaoDark"
        />
        <textarea
          placeholder="Mensaje"
          required
          className="border border-cacaoLight rounded px-4 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-cacaoDark"
        />
        <button
          type="submit"
          className={`bg-cacaoDark text-white rounded py-3 font-semibold transition-colors ${
            enviado ? "bg-green-600" : "hover:bg-cacaoLight"
          }`}
        >
          {enviado ? "¡Mensaje enviado!" : "Enviar"}
        </button>
      </form>
    </section>
  );
};

export default Contacto;
