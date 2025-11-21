import { Link, useLocation } from 'react-router-dom';

interface DesktopNavLinkProps {
  to: string;
  label: string;
}

const DesktopNavLink: React.FC<DesktopNavLinkProps> = ({ to, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link 
      to={to} 
      className="relative px-5 py-2.5 font-medium text-gray-700 transition-colors duration-200 group"
    >
      <span className={`${isActive ? 'text-[#2C5F2D]' : 'group-hover:text-[#2C5F2D]'}`}>
        {label}
      </span>
      <span 
        className={`absolute bottom-1 left-5 right-5 h-0.5 bg-[#2C5F2D] transition-transform duration-200 ${
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </Link>
  );
};

export default DesktopNavLink;