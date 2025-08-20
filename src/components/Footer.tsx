import React from 'react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const menuItems = ["Producto", "Proceso", "Beneficios", "Contacto"];

  return (
    <footer
      className="bg-[#5c4033] text-white py-10 mt-24 text-sm"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Información de contacto */}
        <div>
          <h3 className="text-lg font-semibold mb-2">CacaoPuro / Bemonk</h3>
          <p className="mt-1">Villa del Carbón, Estado de México</p>
          <p className="mt-1">México</p>
          <p className="mt-4 text-xs opacity-80">
            &copy; {year} CacaoPuro. Todos los derechos reservados.
          </p>
        </div>

        {/* Navegación rápida */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Secciones</h3>
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-white font-semibold transition-colors hover:text-yellow-400"
                  style={{
                    background: "transparent",
                    boxShadow: "none",
                    border: "none",
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Redes sociales */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Síguenos</h3>
          <div className="flex space-x-6 mt-2">
            {/* Facebook */}
            <a
              href="https://web.facebook.com/bemonkcacao"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de CacaoPuro"
              className="hover:text-yellow-400 transition-colors duration-150 text-white"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.877v-6.987H7.898v-2.89h2.54v-2.21c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.466h-1.26c-1.243 0-1.63.772-1.63 1.562v1.876h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de CacaoPuro"
              className="hover:text-yellow-400 transition-colors duration-150 text-white"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5a3.75 3.75 0 003.75-3.75v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.25 1a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;