import { useState } from "react";

const menuItems = ["Producto", "Proceso", "Beneficios", "Contacto"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 px-6 py-3 bg-white/95 shadow-lg border-b border-gray-200"
      role="navigation"
      aria-label="Main Navigation"
      style={{
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a
          href="#inicio"
          className="text-2xl font-bold select-none cursor-pointer text-gray-800 tracking-wide transition hover:text-gray-600"
        >
          Bemonk
        </a>

        {/* Menú Desktop */}
        <ul className="hidden md:flex items-center space-x-4">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="px-3 py-2 rounded-md font-medium text-gray-700 hover:text-white hover:bg-gray-700 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa móvil */}
        <button
          className="md:hidden text-gray-700 focus:outline-none p-2 rounded hover:bg-gray-200 transition"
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
        <ul className="md:hidden mt-2 bg-white/95 border-t border-gray-200 shadow flex flex-col items-center space-y-2 py-4 rounded-b-lg">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="block px-6 py-2 rounded-md font-medium text-gray-700 hover:text-white hover:bg-gray-700 transition"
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