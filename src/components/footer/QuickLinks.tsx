import type { FC } from "react";
import { Link } from "react-router-dom";

interface NavLink {
  to: string;
  label: string;
}

interface QuickLinksProps {
  items: NavLink[];
}

const QuickLinks: FC<QuickLinksProps> = ({ items }) => (
  <div>
    <h4 className="text-white font-semibold text-lg mb-6">Quick Links</h4>
    <nav className="space-y-3">
      {items.map((item) => (
        <Link key={item.to} to={item.to} className="block text-gray-300 hover:text-white text-sm group">
          <span className="inline-flex items-center">
            <span className="w-0 group-hover:w-4 h-px bg-[#97BC62] transition-all duration-200 mr-0 group-hover:mr-2"></span>
            {item.label}
          </span>
        </Link>
      ))}
    </nav>
  </div>
);

export default QuickLinks;
