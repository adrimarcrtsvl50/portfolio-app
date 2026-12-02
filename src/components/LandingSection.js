import React from "react";

export default function LandingSection() {
  return (
    <section
      style={{
        minHeight: "85vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "100px 24px 48px",
        backgroundColor: "#2a4365",
        color: "#ffffff",
      }}
    >
      <img
        src="/avatar.jpg"
        alt="Adriana Cortés"
        style={{
          width: "140px",
          height: "140px",
          borderRadius: "50%",
          objectFit: "cover",
          objectPosition: "center 18%",
          marginBottom: "16px",
        }}
      />
      <p style={{ fontSize: "18px", margin: "0 0 12px" }}>Hola, soy Adriana Cortés</p>
      <h1 style={{ fontSize: "36px", maxWidth: "650px", margin: "0 0 12px" }}>
        Desarrolladora de software especializada en aplicaciones web
      </h1>
      <p style={{ fontSize: "18px", opacity: 0.9 }}>
        Construyendo soluciones modernas, limpias y escalables con React.
      </p>
    </section>
  );
}