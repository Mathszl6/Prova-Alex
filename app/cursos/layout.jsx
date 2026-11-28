"use client";

import { useState } from "react";
import Link from "next/link";

const Cursos = [{ id: "1", nome: "Sistemas Web" }, { id: "2", nome: "Banco de Dados" }, { id: "3", nome: "Engenharia de Software" }];

export default function Sidebar({ children }) {
  const [isExpandido, setIsExpandido] = useState(true);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: isExpandido ? "250px" : "80px",
          backgroundColor: "green",
          color: "#ffffff",
          padding: "16px",
          transition: "width 0.3s",
        }}
      >
        <button onClick={() => setIsExpandido(!isExpandido)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "20px",
            cursor: "pointer",
            backgroundColor: "#006400",
            color: "#ffffff",
            border: "1px solid #006400",
            borderRadius: "4px",
          }}>
          {isExpandido ? "X" : "☰"}
        </button>

        {isExpandido && <h2 style={{ fontSize: "18px", marginBottom: "12px" }}>Cursos do TADS</h2>}

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {Cursos.map((curso) => (
            <Link key={curso.id} href={`/cursos/${curso.id}`} prefetch={true}
              style={{
                color: "#ffffff",
                padding: "8px",
                backgroundColor: "#006400",
                borderRadius: "4px",
                textAlign: isExpandido ? "left" : "center",
              }}>
              {isExpandido ? `${curso.id} - ${curso.nome}` : `ID ${curso.id}`}
            </Link>
          ))}
        </nav>
      </aside>

      <main style={{ flex: 1, padding: "32px", backgroundColor: "#ffffff", color: "#111827" }}>
        {children}
      </main>
    </div>
  );
}