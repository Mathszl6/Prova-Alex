"use client";

import { useActionState } from "react";

export default function FormOuvidoria({ action, children }){
    const [estado, formAction, pendente] = useActionState(action, null);

    return(
        <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "450px", marginBottom: "32px" }}>
            {children}

            {estado?.erro && (
                <p style={{ color: "red", fontSize: "14px", fontWeight: "bold" }}>{estado.erro}</p>
            )}

            <button type="submit" disabled={pendente} style={{ backgroundColor: pendente ? "#6b7280" : "#006400", color: "#ffffff", padding: "8px", borderRadius: "4px", cursor: pendente ? "not-allowed" : "pointer" }}>
                {pendente ? "Registrando manifestação..." : "Enviar Manifestação"}
            </button>
        </form>
    )
}
