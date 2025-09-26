// src/components/Skills.jsx
import React from "react";

const Skills = () => {
  const techIcons = [
    { name: "", icon: "/icons/python.png" },
    { name: "", icon: "/icons/server.svg" },
    { name: "", icon: "/icons/sql.svg" },
    { name: "", icon: "/icons/spark.svg" },
    { name: "", icon: "/icons/kafka.svg" },
    { name: "", icon: "/icons/dbt.svg" },
    { name: "", icon: "/icons/git.svg" },
    { name: "", icon: "/icons/hadoop.svg" },
    { name: "", icon: "/icons/postgresql.svg" },
    { name: "", icon: "/icons/mongodb.svg" },
    { name: "", icon: "/icons/databricks.svg" },
    { name: "", icon: "/icons/airflow.svg" },
    { name: "", icon: "/icons/snowflake.svg" },
    { name: "", icon: "/icons/azure.png" },
    { name: "", icon: "/icons/bi.svg" },
  ];

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-light mb-4">Skills/Tools</h2>

      <p className="text-gray-400 mb-6">

      </p>

      {/* Icônes techniques */}
      <div className="flex flex-wrap gap-6 mb-6">
        {techIcons.map((tech, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={tech.icon}
              alt={tech.name}
              className="h-12 w-12 object-contain"
            />
            <span className="mt-2 text-sm text-gray-400">{tech.name}</span>
          </div>
        ))}
      </div>

      <p className="text-gray-400">

      </p>
    </section>
  );
};

export default Skills;
