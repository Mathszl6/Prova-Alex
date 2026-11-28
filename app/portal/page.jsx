import Providers from "../providers";
import { buscarComunicados } from "./servico";

export default function Portal(){
    const comunicados = buscarComunicados();

    return(
        <Providers>
            <h1 style={{ fontSize: "28px", color: "#006400", marginBottom: "16px" }}>Portal de Comunicados Internos - IFMS</h1>

            <section>
                <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Mural de Avisos</h2>
                <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                    {comunicados.map((aviso) => (
                        <li key={aviso.id}>
                            <strong>{aviso.titulo}:</strong> {aviso.descricao}
                        </li>
                    ))}
                </ul>
            </section>
        </Providers>
    )
}
