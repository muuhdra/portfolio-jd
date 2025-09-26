// src/pages/ProjectsPage.jsx
import React from "react";
import { Link } from "react-router-dom";

// ✅ Les projets vivent ici (et on les exporte si d'autres composants en ont besoin)
export const projects = [
  {
    name: "SQL Data Warehouse",
    description:
      "modern data warehouse using SQL Server to consolidate sales data",
    tags: ["SQL Server", "Data warehouse", "Docker", "ETL", "Power BI"],
    repo: "https://github.com/Yan-242/sql-data-warehouse-project",
    logo: "/assets/sql.png",
    logoClass: "<h-18></h-18> w-auto",
    stars: ".", // optionnel
  },  {
    name: "Exploratory data Analysis (EDA)",
    description:
      "Understand and cover data set information usig basic queries, data profiling...",
    tags: ["Azure", "ADF", "Databricks", "Delta", "Power BI"],
    repo: "https://github.com/Yan-242/data-lakehouse-project-1",
    logo: "/assets/eda.png",
    logoClass: "<h-18></h-18> w-auto",
    stars: "—", // optionnel
  },  {
    name: "Data Lakehouse Azure – Project 1",
    description:
      "Modern data pipeline on Azure (ADLS Gen2, ADF, Databricks) using the Medallion Architecture.",
    tags: ["Azure", "ADF", "Databricks", "Delta", "Power BI"],
    repo: "https://github.com/Yan-242/data-lakehouse-project-1",
    logo: "/assets/azure.png",
    logoClass: "<h-18></h-18> w-auto",
    stars: "—", // optionnel
  },  {
    name: "Data Lakehouse Azure – Project 1",
    description:
      "Modern data pipeline on Azure (ADLS Gen2, ADF, Databricks) using the Medallion Architecture.",
    tags: ["Azure", "ADF", "Databricks", "Delta", "Power BI"],
    repo: "https://github.com/Yan-242/data-lakehouse-project-1",
    logo: "/assets/azure.png",
    logoClass: "h-10 w-auto",
    stars: "—", // optionnel
  },
  {
    name: "Data Lakehouse Azure – Project 1",
    description:
      "Modern data pipeline on Azure (ADLS Gen2, ADF, Databricks) using the Medallion Architecture.",
    tags: ["Azure", "ADF", "Databricks", "Delta", "Power BI"],
    repo: "https://github.com/Yan-242/data-lakehouse-project-1",
    logo: "/assets/azure.png",
    logoClass: "<h-18></h-18> w-auto",
    stars: "—", // optionnel
  },
  // ⬇︎ Ajoute tes autres projets ici...
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full bg-dot-grid text-gray-200">
      <div className="container-3xl py-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-light">All projects</h1>
          <Link to="/" className="text-sm text-blue-400 hover:underline">
            ← Back home
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {projects.map((p) => (
            <article
              key={p.name}
              className="
                rounded-xl ring-1 ring-white/5 bg-zinc-900/30 p-2
                hover:translate-y-[-2px] transition
              "
            >
              <div className="flex items-center gap-5">
                {p.logo && (
                  <img
                    src={p.logo}
                    alt={`${p.name} logo`}
                    className={`${p.logoClass} shrink-0`}
                  />
                )}

                <div className="flex-1">
                  <h3 className="text-[20px] leading-6 tracking-wide text-gray-200">
                    {p.name}
                  </h3>

                  <p className="mt-2 text-[15px] leading-6 text-white/65">
                    {p.description}
                  </p>

                  {/* ⭐ (optionnel, conservé si tu veux) */}
                  {p.stars && (
                    <div className="mt-3 text-xs text-white/50">
                      {p.stars} ⭐ ⭐
                    </div>
                  )}

                  {/* 🏷️ Tags */}
                  {p.tags?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t, i) => (
                        <span
                          key={`${p.name}-tag-${i}`}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* 🔗 View repo */}
                  {p.repo && (
                    <div className="mt-4">
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-blue-400 hover:underline inline-flex items-center gap-2"
                      >
                        View repo
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M14 3h7v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H14V3ZM5 5h6v2H7v10h10v-4h2v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
