import { notFound } from "next/navigation";

const infoCursos = {
  "1": {
    titulo: "Sistemas Web",
    cargaHoraria: "51 horas",
    ementa: "Estruturação de documentos web utilizando linguagem de marcação de texto e hipermídia; estilização de documentos web com folhas de estilo; projeto e implementação de layouts responsivos; criação e estilização de formulários de entrada de dados.",
    preRequisitos: ["Nenhum"],
  },
  "2": {
    titulo: "Banco de Dados",
    cargaHoraria: "51 horas",
    ementa: "Teoria da informação. Modelagem relacional. Modelagem lógica. Sistemas Gerenciadores de Bancos de Dados (SGBDs). SQL.",
    preRequisitos: ["Matemática Elementar", "Algoritmos"],
  },
  "3": {
    titulo: "Engenharia de Software",
    cargaHoraria: "51 horas",
    ementa: "Processo de Desenvolvimento de Software. Mapeamento de demandas. Modelagem de negócios. Processo da Engenharia de Requisitos. Classificação de requisitos: funcionais e não funcionais. Técnicas de elicitação de requisito. Modelagem de requisitos.",
    preRequisitos: ["Nenhum"],
  },
};

export default async function DetalhesCursos({ params }) {
  const { id } = await params;
  const curso = infoCursos[id];

  if (!curso) {
    notFound();
  }

  return (
    <div>
      <h1 style={{ fontSize: "28px", color: "#006400", marginBottom: "8px" }}>
        {curso.titulo}
      </h1>
      <p style={{ color: "black", marginBottom: "24px" }}>
        <strong>Carga Horária:</strong> {curso.cargaHoraria}
      </p>

      <section style={{ marginBottom: "24px" }}>
        <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Ementa</h2>
        <p style={{ lineHeight: "1.6" }}>{curso.ementa}</p>
      </section>

      <section>
        <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Pré-requisitos</h2>
        <ul style={{ paddingLeft: "20px" }}>
          {curso.preRequisitos.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}