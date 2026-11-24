
import './App.css'

import logo from "./assets/DIRF_logo.png";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc",
        textAlign: "center",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <img
        src={logo}
        alt="DIRF"
        style={{
          width: "250px",
          maxWidth: "90%",
          marginBottom: "2rem",
        }}
      />

      <h1
        style={{
          fontSize: "3rem",
          color: "#1e293b",
          marginBottom: "1rem",
        }}
      >
        🚧 Site en cours de développement
      </h1>

      <p
        style={{
          color: "#64748b",
          fontSize: "1.2rem",
          maxWidth: "600px",
          lineHeight: "1.6",
        }}
      >
        Notre équipe travaille actuellement sur la création de notre nouvelle
        plateforme dédiée à la sécurité informatique, l'audit et le suivi.
        Revenez bientôt pour découvrir nos services.
      </p>

      <a
        href="mailto:contact@dirf.fr"
        style={{
          marginTop: "2rem",
          padding: "12px 24px",
          backgroundColor: "#2563eb",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        Nous contacter
      </a>
    </div>
  );
}