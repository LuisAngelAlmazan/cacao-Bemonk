import { useState } from "react";

const menuItems = ["Producto", "Proceso", "Beneficios", "Contacto"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full bg-white shadow-md z-50 px-6 py-4 border-b border-gray-300"
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a
          href="#inicio"
          className="text-3xl font-extrabold select-none cursor-pointer transition-colors duration-200
                     hover:text-cacaoDark hover:scale-105"
        >
          Bemonk
        </a>

        {/* Menú Desktop */}
        <ul className="hidden md:flex space-x-6">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 rounded-md font-semibold text-sm text-cacaoDark border-2 border-cacaoDark bg-white
                           hover:bg-cacaoDark hover:text-white transition-colors duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa móvil */}
        <button
          className="md:hidden text-cacaoDark focus:outline-none p-2 rounded-md hover:bg-gray-200 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menú Móvil */}
      {isOpen && (
        <ul className="md:hidden mt-2 bg-white border-t border-gray-200 shadow-sm flex flex-col items-center space-y-2 py-4">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="block px-6 py-2 rounded-md font-semibold text-base text-cacaoDark border-2 border-cacaoDark bg-white
                           hover:bg-cacaoDark hover:text-white transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
