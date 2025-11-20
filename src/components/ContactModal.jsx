import React, { useEffect, useState, useCallback } from "react";

const MAIL_TO = "dangohy@gmail.com"; // <-- remplace par ton adresse

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const max = 1000;

  const onClose = useCallback(() => {
    setOpen(false);
    // optionnel: reset
    // setMessage(""); setEmail("");
  }, []);

  const onSend = useCallback((e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // mailto simple (limites ~2k caractères selon OS/clients)
    const subject = encodeURIComponent("Message from portfolio");
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${email || "dangohy@gmail.com"}`
    );
    window.location.href = `mailto:${MAIL_TO}?subject=${subject}&body=${body}`;
    // tu peux aussi fermer la modale :
    setOpen(false);
  }, [message, email]);

  // Ouvre la modale quand on reçoit l’événement navigateur “open-contact”
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-contact", onOpen);
    return () => window.removeEventListener("open-contact", onOpen);
  }, []);

  // Gestion de la touche Escape pour fermer le modal
  useEffect(() => {
    if (!open) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  // Focus trap et focus initial sur le textarea
  useEffect(() => {
    if (!open) return;

    const textarea = document.querySelector('textarea[placeholder="Write a message..."]');
    if (textarea) {
      textarea.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      aria-modal="true"
      role="dialog"
    >
      {/* carte */}
      <div className="
        w-[min(620px,90vw)] rounded-xl bg-zinc-900/80 ring-1 ring-white/10
        shadow-[0_30px_120px_-20px_rgba(0,0,0,0.7)] relative
        text-white/90
      ">
        {/* Close Button - Plus visible */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 h-10 w-10 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors group"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/70 group-hover:text-white" fill="currentColor">
            <path d="M6.225 4.811 4.81 6.225 10.586 12l-5.775 5.775 1.414 1.414L12 13.414l5.775 5.775 1.414-1.414L13.414 12l5.775-5.775-1.414-1.414L12 10.586 6.225 4.811Z" />
          </svg>
        </button>

        {/* header */}
        <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-4">
          <div className="flex items-center gap-3">
            <img
              src="/image/moi.jpg" /* remplace par ton avatar */
              alt="Jordi Dangoh profile picture"
              loading="lazy"
              className="h-10 w-10 rounded-full object-cover"
            />
            <h3 className="text-lg sm:text-xl font-medium">Jordi Dangoh</h3>
          </div>

          <div className="mt-5 border-l-2 border-white/15 pl-4 text-white/85 leading-relaxed">
            Hey, thanks for visiting my website! If you have any questions,
            feel free to send me a message.
          </div>
        </div>

        {/* formulaire */}
        <form onSubmit={onSend} className="px-6 sm:px-8 pb-6 sm:pb-5">
          <div className="space-y-4">
            {/* Champ Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-2">
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, max))}
                placeholder="Write your message here..."
                rows={6}
                required
                className="w-full resize-none bg-zinc-800/50 ring-1 ring-white/10 rounded-xl p-4 outline-none placeholder-white/40 focus:ring-2 focus:ring-sky-400/60"
              />
              <div className="mt-2 text-sm text-white/50">
                {message.length} / {max}
              </div>
            </div>

            {/* Champ Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">
                Your Email <span className="text-red-400">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                required
                className="w-full bg-zinc-800/50 ring-1 ring-white/10 rounded-xl p-4 outline-none placeholder-white/40 focus:ring-2 focus:ring-sky-400/60"
              />
            </div>

            {/* Bouton Send */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-6 py-3 font-medium text-white hover:bg-sky-500 disabled:opacity-40 transition-colors"
                disabled={!message.trim() || !email.trim()}
              >
                Send Message
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
