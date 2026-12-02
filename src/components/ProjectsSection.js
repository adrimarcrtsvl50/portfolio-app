import React from "react";

const projects = [
  {
    title: "React Space",
    description:
      "Handy tool belt to create amazing AR components in a React app, with redux integration via middleware",
    image: "/images/photo1.jpg",
  },
  {
    title: "React Infinite Scroll",
    description:
      "A scrollable bottom sheet with virtualisation support, native animations at 60 FPS and fully implemented in JS land 🔥",
    image: "/images/photo2.jpg",
  },
  {
    title: "Photo Gallery",
    description:
      "A One-stop shop for photographers to share and monetize their photos, allowing them to have a second source of income",
    image: "/images/photo3.jpg",
  },
  {
    title: "Event planner",
    description:
      "A mobile application for leisure seekers to discover unique events and activities in their city with a few taps",
    image: "/images/photo4.jpg",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects-section"
      style={{
        padding: "64px 48px",
        backgroundColor: "#14532d",
        color: "#ffffff",
      }}
    >
      <h2 style={{ fontSize: "28px", marginBottom: "32px" }}>Featured Projects</h2>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
      <div className="projects-grid">
        {projects.map((project) => (
          <article
            key={project.title}
            style={{
              backgroundColor: "#ffffff",
              color: "#111827",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "16px 20px 20px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "20px" }}>{project.title}</h3>
              <p style={{ margin: "0 0 16px", color: "#4b5563", lineHeight: 1.5 }}>
                {project.description}
              </p>
              <a
                href="#projects-section"
                style={{ color: "#6b7280", fontWeight: 500, textDecoration: "none" }}
              >
                See more →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}