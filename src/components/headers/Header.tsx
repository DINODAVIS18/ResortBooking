import { Link } from 'react-router-dom';
import Sidebar from './mobileHeader/Sidebar';
import DesktopNavLink from './DesktopNavLink';
import { navigationItems } from './navLinks';
import { useEffect, useState } from 'react';

const Header: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <div className="h-24" />
      
      <header
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 ${
          showHeader && !sidebarOpen ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"
        }`}
      >
        <div 
          className={`bg-white rounded-2xl  transition-all duration-300 ${
            isScrolled ? "shadow-2xl" : "shadow-lg"
          }`}
          style={{
            backdropFilter: 'blur(50px)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)'
          }}
        >
          <div className="container mx-auto flex justify-between items-center px-6 lg:px-8 py-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div 
                className="flex items-center justify-center w-11 h-11 bg-[#2C5F2D] rounded-xl shadow-md transform transition-transform duration-200 group-hover:scale-105"
              >
                <svg 
                  className="w-6 h-6 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[#2C5F2D] font-bold text-xl leading-tight tracking-tight">
                  StaySphere
                </span>
                <span className="text-gray-500 text-xs font-medium hidden sm:block">
                  Discover Your Perfect Resort
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item: any) => (
                <DesktopNavLink key={item.to} to={item.to} label={item.label} />
              ))}
            </nav>

            <button
              className="md:hidden w-10 h-10 flex items-center justify-center text-[#2C5F2D] rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:bg-gray-50"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Menu"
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
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  )
}

export default Header