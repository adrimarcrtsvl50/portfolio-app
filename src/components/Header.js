import React, { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socials = [
  { icon: FaEnvelope, url: "mailto:tu.correo@ejemplo.com", label: "Email" },
  { icon: FaGithub, url: "https://github.com/tu-usuario", label: "GitHub" },
  { icon: FaLinkedin, url: "https://linkedin.com/in/tu-usuario", label: "LinkedIn" },
];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setHidden(true); // Bajando: ocultar header
      } else if (currentScrollY < lastScrollY.current) {
        setHidden(false); // Subiendo: mostrar header
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 48px",
        backgroundColor: "#18181b",
        color: "#ffffff",
        transform: hidden ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 0.3s ease-in-out",
      }}
    >
      <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        {socials.map(({ icon: Icon, url, label }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={{ color: "#ffffff", fontSize: "20px" }}
          >
            <Icon />
          </a>
        ))}
      </nav>

      <nav style={{ display: "flex", gap: "24px" }}>
        <a
          href="#projects-section"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("projects-section");
          }}
          style={{ color: "#ffffff", textDecoration: "none", fontWeight: 500 }}
        >
          Projects
        </a>
        <a
          href="#contactme-section"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("contactme-section");
          }}
          style={{ color: "#ffffff", textDecoration: "none", fontWeight: 500 }}
        >
          Contact Me
        </a>
      </nav>
    </header>
  );
}