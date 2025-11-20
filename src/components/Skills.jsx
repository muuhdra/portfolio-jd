import React from "react";
import { techIcons } from "../data/skills";

const Skills = () => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-light mb-4">Skills/Tools</h2>

      {/* Icônes techniques */}
      <div className="flex flex-wrap gap-6 mb-6">
        {techIcons.map((tech, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={tech.icon}
              alt={tech.name}
              loading="lazy"
              className="h-12 w-12 object-contain"
            />
            <span className="mt-2 text-sm text-gray-400">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
