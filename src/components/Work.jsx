import React from "react";

const Work = () => {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-light mb-4">Work</h2>

      <p className="text-gray-400 mb-4">
        I am currently open to a professional opportunity in a{" "}
        <a className="text-blue-400">
          stable
        </a>{" "}
        and{" "}
        <a className="text-blue-400">
          Stimulating
        </a>{" "}
        environment that encourages both{" "}
        <a className="text-blue-400">
          Growth
        </a>{" "}
        and{" "}
        <a className="text-blue-400">
          Fulfillment
        </a>
        . My goal is to apply my skills, actively contribute to impactful projects,
        and continue developing my expertise in data engineering while creating{" "}
        <a className="text-blue-400">
          Value
        </a>{" "}
        for the team and the{" "}
        <a className="text-blue-400">
          Organisation
        </a>
        .
      </p>

      <div className="text-right">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent("open-contact"))}
          className="text-blue-400 hover:underline inline-flex items-center text-sm cursor-pointer bg-transparent border-none"
        >
          Contact me for my CV
          <svg className="w-4 h-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Work;



