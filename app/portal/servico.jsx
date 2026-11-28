import 'server-only';

const listaComunicados = [
    { id: 1, titulo: "Rematrícula 2027.1", descricao: "O período de rematrícula para o curso de TADS estará aberto no sistema acadêmico." },
    { id: 2, titulo: "Manutenção dos Laboratórios", descricao: "Os laboratórios de informática passarão por manutenção neste fim de ano." },
    { id: 3, titulo: "Submissão de Projetos Integradores", descricao: "Prazo final para envio da documentação dos projetos integradores do semestre." },
];

export function buscarComunicados(){
    return listaComunicados;
}
