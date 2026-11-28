"use client";

import { useState, useEffect, useMemo } from "react";

export default function Projetos() {
    const [isNome, setIsNome] = useState("");
    const [isArea, setIsArea] = useState("Front-end");
    const [isPrazo, setIsPrazo] = useState("");

    const [isProjetos, setIsProjetos] = useState([]);
    const [isCarregado, setIsCarregado] = useState(false);

    const [isBusca, setIsBusca] = useState("");
    const [isFiltroArea, setIsFiltroArea] = useState("Todas");

    useEffect(() => {
        const salvos = localStorage.getItem("projetos");
        if (salvos) setIsProjetos(JSON.parse(salvos));
        setIsCarregado(true);
    }, []);

    useEffect(() => {
        if (isCarregado) {
            localStorage.setItem("projetos", JSON.stringify(isProjetos));
        }
    }, [isProjetos, isCarregado]);

    function cadastrarProjeto(proj){
        proj.preventDefault();
            if (isNome.length < 5) return;

        const novoProjeto = {
            id: Date.now(),
            nome: isNome,
            area: isArea,
            prazo: isPrazo,
        };
    
        setIsProjetos([...isProjetos, novoProjeto]);
        setIsNome("");
        setIsPrazo("");
    }

    const projetosFiltrados = useMemo(() => {
        return isProjetos.filter((proj) =>
            proj.nome.toLowerCase().includes(isBusca.toLowerCase()) &&
            (isFiltroArea === "Todas" || proj.area === isFiltroArea)
        );
    }, [isProjetos, isBusca, isFiltroArea]);

    return(
        <div style={{
            padding: "32px",
            backgroundColor: "#ffffff",
            color: "black",
            minHeight: "100vh" }}>
            <h1 style={{fontSize: "28px", color: "#006400", marginBottom: "16px"}}>Painel Interativo de Gestão de Projetos - TADS</h1>

            <form onSubmit={cadastrarProjeto} style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "450px", marginBottom: "32px" }}>
                <div>
                    <label>Nome do Projeto: </label>
                    <input type="text" value={isNome} onChange={(proj) => setIsNome(proj.target.value)}
                        aria-invalid={isNome.length < 5 ? "true" : "false"}
                        aria-describedby="erro-nome"
                        style={{
                            border: isNome.length < 5 ? "2px solid red" : "1px solid #006400",
                            padding: "6px",
                            borderRadius: "4px",
                            width: "100%" }}/>
                    {isNome.length < 5 && (
                        <span id="erro-nome" style={{color: "red", fontSize: "14px" }}>Mínimo de 5 caracteres.</span>
                    )}
                </div>

                <div>
                    <label>Área Temática: </label>
                    <select value={isArea} onChange={(proj) => setIsArea(proj.target.value)} style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px", width: "100%" }}>
                        <option value="Front-end">Front-end</option>
                        <option value="Back-end">Back-end</option>
                        <option value="Mobile">Mobile</option>
                        <option value="DevOps">DevOps</option>
                    </select>
                </div>

                <div>
                    <label>Prazo de Conclusão: </label>
                    <input type="date" value={isPrazo} onChange={(proj) => setIsPrazo(proj.target.value)} style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px", width: "100%" }}/>
                </div>

                <button type="submit" style={{ backgroundColor: "#006400", color: "#ffffff", padding: "8px", borderRadius: "4px", cursor: "pointer" }}>Cadastrar Projeto</button>
            </form>

            <section style={{ marginBottom: "24px", maxWidth: "450px" }}>
                <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Filtrar Projetos</h2>
                <div style={{ display: "flex", gap: "10px" }}>
                    <input type="text" placeholder="Buscar projeto..." value={isBusca} onChange={(proj) => setIsBusca(proj.target.value)} style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px", flex: 1 }}/>
                    <select value={isFiltroArea} onChange={(proj) => setIsFiltroArea(proj.target.value)} style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px" }}>
                        <option value="Todas">Todas</option>
                        <option value="Front-end">Front-end</option>
                        <option value="Back-end">Back-end</option>
                        <option value="Mobile">Mobile</option>
                        <option value="DevOps">DevOps</option>
                    </select>
                </div>
            </section>

            <section>
                <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Projetos Cadastrados</h2>
                <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                    {projetosFiltrados.map((proj) => (
                        <li key={proj.id}>
                            <strong>{proj.nome}</strong> - {proj.area} (Prazo: {proj.prazo})
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
