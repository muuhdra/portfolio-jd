import React, { useEffect, useState } from "react";
import { render } from "react-dom";

const Hero = () => {
  const [now, setNow] = useState(new Date());

  // met à jour l'heure chaque seconde
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // heure de Manille (PHT)
  const fmt = new Intl.DateTimeFormat("en-PH", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Manila",
  });
  const timeStr = fmt.format(now); // ex: "10:42 PM"

  // nuit si < 6h ou >= 18h à Manille
  const hoursInManila = Number(
    new Intl.DateTimeFormat("en-PH", { hour: "2-digit", hour12: false, timeZone: "Asia/Manila" })
      .format(now)
  );
  const isNight = hoursInManila < 6 || hoursInManila >= 18;

  return (
    <section className="mb-12">
      {/* Carte avec faux fond "map/texture" */}
      <div
        className="relative h-56 sm:h-64 rounded-xl overflow-hidden ring-1 ring-white/5 bg-[#0f131a]"
        style={{
          backgroundImage:
            // deux couches de points + voile radial
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundPosition: "0 0, 20px 20px",
          backgroundSize: "40px 40px, 40px 40px",
        }}
      >
        {/* Dégradé sombre vers le bas pour la lisibilité du titre */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#0f131a]/20 to-[#0f131a]/80" />

        {/* Chip heure en haut-gauche */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium bg-white/10 text-gray-200 backdrop-blur">
          {isNight ? (
            // lune
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
            </svg>
          ) : (
            // soleil
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 4v2m0 12v2m8-8h-2M6 12H4m12.95-6.95l-1.414 1.414M8.464 17.536l-1.414 1.414m10.9 0l-1.414-1.414M8.464 6.464 7.05 5.05" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" />
            </svg>
          )}
          <span>{timeStr} PHT</span>
        </div>

        {/* Photo en haut-droite (change la source si besoin) */}
        <img
          src="/image/moi.jpg"
          alt="Profile"
          className="absolute bottom-4 right-4 w-28 h-28 sm:w-32 sm:h-34 object-cover rounded-xl ring-1 ring-white/10 shadow-lg"
        />

        {/* Titres en bas-gauche */}
        <div className="absolute left-5 right-5 bottom-5">
          <p className="text-sm text-slate-300">Hello,</p>
          <h1 className="mt-1 text-4xl sm:text-5xl font-light tracking-tight text-gray-200">
            I'm Jordi!
          </h1>
        </div>
      </div>

      {/* Sous-texte sous la carte */}
      <p className="mt-6 text-slate-400 leading-relaxed">
        I'm a passionate Data Engineer with almost 1 year of experience turning raw data into meaningful insights.
        I work with modern tools like Azure Data Factory, Databricks, Azure Synapse Analytics, Delta Lake,
        and the Data Lakehouse to build efficient data pipelines and solutions in the cloud. I love learning
        new technologies and continuously improving my skills to stay up-to-date with the latest in the field.
      </p>
    </section>
  );
};

export default Hero;

