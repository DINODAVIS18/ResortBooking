import type { FC } from "react";
import type { SocialLink } from "../types/FooterTypes";

interface Props {
  items: SocialLink[];
}

const SocialLinksSection: FC<Props> = ({ items }) => (
  <div>
    <h4 className="text-white font-semibold text-lg mb-6">Follow Us</h4>
    <div className="flex space-x-4 mb-6">
      {items.map((social) => (
        <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"
           className="flex items-center justify-center w-10 h-10 bg-white bg-opacity-10 rounded-lg text-[#2C5F2D] hover:text-[#0d1c0d] hover:bg-opacity-20 transition-all duration-300 hover:scale-110 hover:-translate-y-1"
           aria-label={social.name}>
          {social.icon}
        </a>
      ))}
    </div>
    <p className="text-gray-400 text-xs leading-relaxed">
      Stay updated with our latest offers and travel inspiration.
    </p>
  </div>
);

export default SocialLinksSection;
