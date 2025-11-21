import type { FC } from "react";
import { Link } from "react-router-dom";

const LogoSection: FC = () => (
  <div className="space-y-6">
    <Link to="/" className="flex items-center space-x-3 group">
      <div className="flex items-center justify-center w-11 h-11 bg-white rounded-xl shadow-md">
        {/* SVG logo code here */}
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-white font-bold text-xl leading-tight">
          StaySphere
        </span>
      </div>
    </Link>
    <p className="text-gray-300 text-sm leading-relaxed">
      Your gateway to unforgettable resort experiences. We bring comfort, luxury, and nature together in perfect harmony.
    </p>
  </div>
);

export default LogoSection;
