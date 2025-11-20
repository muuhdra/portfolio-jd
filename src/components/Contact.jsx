import React from 'react';
import { socialLinks } from '../data/socialLinks.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const Contact = () => {
  const { theme } = useTheme();

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-light mb-4">{"Let's connect"}</h2>
      <p className="text-gray-400 mb-6">
        Feel free to connect with me on any of these platforms!
      </p>
      <div className="flex flex-wrap gap-2">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-full flex items-center gap-2 transition-colors ${theme === 'light'
                ? 'bg-white border border-gray-300 text-gray-900 hover:bg-gray-100'
                : 'bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white'
              }`}
          >
            {link.icon}
            <span>{link.handle}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
