import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

function useScrollDirection({ threshold = 6 } = {}) {
  const [dir, setDir] = useState("up");
  const lastY = useRef(typeof window !== "undefined" ? window.scrollY : 0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const delta = y - lastY.current;
      if (Math.abs(delta) > threshold) {
        setDir(delta > 0 ? "down" : "up");
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return dir;
}

const IconProfile = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="currentColor"
      d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 12c-4.418 0-8 2.239-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.761-3.582-5-8-5Z"
    />
  </svg>
);

const IconChat = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="currentColor"
      d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-4 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
    />
  </svg>
);

export default function FloatingNav() {
  const dir = useScrollDirection({ threshold: 8 });
  const [visible, setVisible] = useState(true);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (window.scrollY <= 8) {
      setVisible(true);
      return;
    }
    setVisible(dir === "up");
  }, [dir]);

  return (
    <div
      className="
        fixed inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))]
        z-50 flex justify-center pointer-events-none
        will-change-transform
      "
    >
      <nav
        className={[
          "pointer-events-auto select-none",
          "rounded-2xl border border-white/10 bg-zinc-800/70 backdrop-blur",
          "shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]",
          "px-4 py-2",
          // transition + reduced motion
          "transition-all duration-300 motion-reduce:transition-none",
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        ].join(" ")}
        aria-label="Floating navigation"
      >
        <ul className="flex items-center gap-8">
          {/* Profile */}
          <li>
            <Link
              to="/"
              className="
                flex flex-col items-center gap-1 text-[12px]
                text-white/85 hover:text-sky-400 transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:ring-offset-0 rounded-md
              "
              aria-label="Go to homepage"
            >
              <IconProfile className="h-5 w-5 text-sky-400" />
              <span>Profile</span>
            </Link>
          </li>

          <li className="h-5 w-px bg-white/10" aria-hidden="true" />

          {/* Theme Toggle */}
          <li>
            <button
              onClick={toggleTheme}
              className="
                flex flex-col items-center gap-1 text-[12px]
                text-white/85 hover:text-amber-400 transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 rounded-md
                bg-transparent border-none cursor-pointer
              "
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <svg className="h-5 w-5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
                </svg>
              ) : (
                <svg className="h-5 w-5 text-slate-700" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clipRule="evenodd" />
                </svg>
              )}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </li>

          <li className="h-5 w-px bg-white/10" aria-hidden="true" />

          {/* Contact -> ouvre la modale */}
          <li>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent("open-contact"));
              }}
              className="
                flex flex-col items-center gap-1 text-[12px]
                text-white/85 hover:text-sky-400 transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 rounded-md
              "
              aria-label="Open contact form"
            >
              <IconChat className="h-5 w-5 text-white/80" />
              <span>Contact</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
