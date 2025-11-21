import type{ FC } from "react";
import type { ContactInfoItem } from "../types/FooterTypes";

interface Props {
  items: ContactInfoItem[];
}

const ContactInfoSection: FC<Props> = ({ items }) => (
  <div>
    <h4 className="text-white font-semibold text-lg mb-6">Get in Touch</h4>
    <div className="space-y-4">
      {items.map((contact, index) => (
        <a key={index} href={contact.href} className="flex items-start space-x-3 text-gray-300 hover:text-white group">
          <div className="text-[#97BC62] mt-0.5">{contact.icon}</div>
          <span className="text-sm">{contact.text}</span>
        </a>
      ))}
    </div>
  </div>
);

export default ContactInfoSection;
