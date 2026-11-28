import { Suspense } from "react";

const metricasRapidas = {
    alunosAtivos: 100,
    turmas: 2,
    aprovacaoGeral: "67%",
};

const relatorioEvasao = [
    { semestre: "2026.2", taxa: "13%", motivoPrincipal: "Trancamento de Matrícula" },
    { semestre: "2026.1", taxa: "3%", motivoPrincipal: "Transferência de curso" },
    { semestre: "2026.2", taxa: "17%", motivoPrincipal: "Incompatibilidade de horário com trabalho"},
];


function SkeletonEvasao(){
    return(
        <div style={{ border: "2px dashed #006400", padding: "16px", borderRadius: "6px", maxWidth: "550px" }}>
            <p style={{ color: "#006400", fontWeight: "bold" }}>Carregando Relatório Histórico de Evasão...(Aguarde 3s)</p>
        </div>       
    )
}

async function BlocoEvasao(){
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return(
        <section style={{ border: "2px solid #006400", padding: "16px", borderRadius: "6px", maxWidth: "550px" }}>
            <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Bloco B - Relatório Histórico de Evasão</h2>
            <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                {relatorioEvasao.map((item, index) => (
                    <li key={index}>
                        <strong>Semestre {item.semestre}:</strong> Taxa de {item.taxa} - Motivo: {item.motivoPrincipal}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default async function Dashboard(){
    await new Promise((resolve) => setTimeout(resolve, 500));

    return (
        <div style={{ padding: "32px", backgroundColor: "#ffffff", color: "black", minHeight: "100vh" }}>
            <h1 style={{ fontSize: "28px", color: "#006400", marginBottom: "24px" }}>Dashboard Analítico Acadêmico - TADS</h1>

            <section style={{ border: "2px solid #006400", padding: "16px", borderRadius: "6px", marginBottom: "24px", maxWidth: "550px" }}>
                <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Bloco A - Métricas Rápidas</h2>
                <p style={{ lineHeight: "1.8" }}><strong>Alunos Ativos:</strong> {metricasRapidas.alunosAtivos}</p>
                <p style={{ lineHeight: "1.8" }}><strong>Turmas:</strong> {metricasRapidas.turmas}</p>
                <p style={{ lineHeight: "1.8" }}><strong>Aprovação Geral:</strong> {metricasRapidas.aprovacaoGeral}</p>
            </section>

            <Suspense fallback={<SkeletonEvasao />}>
                <BlocoEvasao />
            </Suspense>
        </div>
    )
}
