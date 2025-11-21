import React from "react";
import MobileNavLink from "./MobileNavLinkProps";
import { navigationItems } from "../navLinks";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 ${
          isOpen
            ? "opacity-50 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed top-0 left-0 w-72 h-full bg-white shadow-2xl transform transition-transform duration-300 ease-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
        aria-label="Mobile Menu"
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-200 bg-linear-to-r from-[#2C5F2D] to-[#144115]">
          <div className="text-white font-bold text-2xl tracking-tight">
            Menu
          </div>
          <button
            className="text-white hover:bg-white hover:text-black hover:bg-opacity-20 rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            onClick={onClose}
            aria-label="Close Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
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

        <nav className="flex flex-col mt-2 px-3">
          {navigationItems.map(({ to, label, icon }) => (
            <MobileNavLink
              key={to}
              to={to}
              label={label}
              icon={icon}
              onClick={onClose}
            />
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-500 text-center">© 2025 StaySphere</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;