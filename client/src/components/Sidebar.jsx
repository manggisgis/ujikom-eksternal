import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? "bg-orange-100 text-orange-900"
      : "text-stone-600 hover:bg-orange-50 hover:text-orange-800";
  };

  const menuItems = [
    {
      path: "/",
      label: "POS",
    },
    {
      path: "/invoices",
      label: "Invoices",
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={onClose}
        ></div>
      )}

      <div
        className={`
          fixed inset-y-0 left-0 w-64 bg-white border-r border-stone-200 shadow-xl z-50 
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:shadow-none
        `}
      >
        <div className="p-6 border-b border-stone-100 flex justify-between items-center h-20">
          <h1 className="text-2xl font-bold text-stone-900 tracking-tight flex items-center gap-2">
            POS System
          </h1>
          <button
            onClick={onClose}
            className="md:hidden text-stone-400 hover:text-stone-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => onClose && window.innerWidth < 768 && onClose()}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 ${isActive(item.path)}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-stone-100">
          <div className="text-xs text-stone-400 text-center">
            &copy; 2026 POS System
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
