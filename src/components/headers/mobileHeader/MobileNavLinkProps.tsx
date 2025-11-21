import { Link, useLocation } from 'react-router-dom';

interface MobileNavLinkProps {
  to: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ to, label, icon, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className="relative group flex items-center px-4 py-3.5 rounded-lg font-medium transition-all duration-200 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-[#2C5F2D] focus:ring-opacity-50"
    >
      <div className={`w-5 h-5 mr-3 transition-colors ${
        isActive ? 'text-[#2C5F2D]' : 'text-gray-400 group-hover:text-[#2C5F2D]'
      }`}>
        {icon}
      </div>
      <span className={`${isActive ? 'text-[#2C5F2D]' : 'text-gray-700 group-hover:text-[#2C5F2D]'}`}>
        {label}
      </span>
      <span 
        className={`absolute bottom-2 left-12 right-4 h-0.5 bg-[#2C5F2D] transition-transform duration-200 ${
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </Link>
  );
};

export default MobileNavLink;