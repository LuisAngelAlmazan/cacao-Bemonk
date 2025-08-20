const Beneficios = () => (
  <section
    id="beneficios"
    className="py-20 bg-cacaoLight/20"
  >
    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
      {/* Imagen Infográfica */}
      <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <img src="/beneficios.jpg" alt="Beneficios del cacao" className="w-full h-auto" loading="lazy" />
      </div>

      {/* Lista con texto mejorado */}
      <div>
        <h2 className="text-4xl font-bold mb-6 text-cacaoDark">Beneficios del Cacao</h2>
        <ul className="list-disc list-inside text-cacaoDark space-y-4 leading-relaxed text-lg">
          <li><strong>Antioxidantes poderosos:</strong> Neutralizan radicales libres y retrasan el envejecimiento celular.</li>
          <li><strong>Corazón saludable:</strong> Mejora la presión arterial y el flujo sanguíneo gracias al óxido nítrico.</li>
          <li><strong>Minerales esenciales:</strong> Fuente natural de magnesio, hierro y calcio para más energía y bienestar.</li>
          <li><strong>Mejora el ánimo y cerebro:</strong> Estimula serotonina y dopamina, elevando tu estado de ánimo y el enfoque.</li>
          <li><strong>Claridad mental:</strong> Apoya la función cognitiva a través de mejor circulación cerebral.</li>
        </ul>
      </div>
    </div>
  </section>
);

export default Beneficios;
