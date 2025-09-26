import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../pages/ProjectsPage";
import { BsGithub } from "react-icons/bs";

const Badge = ({ icon, children }) => (
  <div className="flex items-center gap-1 text-[13px] leading-4 text-white/65">
    <span className="inline-flex h-4 w-4 items-center justify-center">{icon}</span>
    {children}
  </div>
);

const DlIcon = (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8.707 10.293L11 12.586V4a1 1 0 0 1 1-1Zm-7 14a1 1 0 1 0 0 2h14a1 1 0 1 0 0-2H5Z" />
  </svg>
);

const StarIcon = (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.27Z" />
  </svg>
);

function Card({ p }) {
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="
        flex-shrink-0 w-[240px] md:w-[240px]
        relative flex flex-col overflow-hidden
        rounded-2xl bg-zinc-900/90 ring-1 ring-white/5
        transition-transform duration-300 hover:-translate-y-[1px]
        h-[300px] p-6
      "
    >
      {/* badges */}

      {/* halo */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* logo */}
      <div className="mt-10 mb-10 flex h-32 items-center justify-center">
        <img src={p.logo} alt={`${p.name} logo`} className={`${p.logoClass} w-24 h-24 object-contain`} />
      </div>

      {/* titre + desc */}
      <div className="mt-auto">
        <h3 className="text-lg leading-5 tracking-wide text-gray-200">{p.name}</h3>
        <p className="mt-1 text-sm leading-6 text-white/60">{p.description}</p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/10 to-transparent" />
    </Link>
  );
}

export default function FeaturedProjects() {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-light mb-4">Featured projects</h2>

      {/* carrousel scrollable */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {projects.map((p) => (
          <Card key={p.slug} p={p} />
        ))}
      </div>

      <div className="mt-2 text-right">
        <Link
          to="/projects"
          className="inline-flex items-center text-sm text-blue-400 hover:underline"
        >
          See all my projects →
        </Link>
      </div>
    </section>
  );
}
