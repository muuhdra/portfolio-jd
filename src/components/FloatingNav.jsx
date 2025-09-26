import React, { useEffect, useRef, useState } from "react";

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
            <a
              href="#profile"
              className="
                flex flex-col items-center gap-1 text-[12px]
                text-white/85 hover:text-sky-400 transition-colors
                focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:ring-offset-0 rounded-md
              "
              aria-label="Go to profile"
            >
              <IconProfile className="h-5 w-5 text-sky-400" />
              <span>Profile</span>
            </a>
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
