import { revalidatePath } from "next/cache";
import FormOuvidoria from "./formouvidoria";

const listaManifestacoes = [{ id: 1, nome: "Matheus", tipo: "Elogio", mensagem: "Os computadores do laboratório estão excelentes." },];

async function registrarManifestacao(estadoAnterior, formData){
    "use server";

    await new Promise((resolve) => setTimeout(resolve, 800));

    const nome = formData.get("nome");
    const tipo = formData.get("tipo");
    const mensagem = formData.get("mensagem");

    if (!mensagem || mensagem.trim().length < 10) {
        return { erro: "A mensagem deve possuir no mínimo 10 caracteres." };
    }

    listaManifestacoes.push({
        id: Date.now(),
        nome: nome,
        tipo: tipo,
        mensagem: mensagem,
    });

    revalidatePath("/ouvidoria");
    return { erro: null };
}

export default function Ouvidoria(){
    return(
        <div style={{ padding: "32px", backgroundColor: "#ffffff", color: "black", minHeight: "100vh" }}>
            <h1 style={{ fontSize: "28px", color: "#006400", marginBottom: "16px" }}>Mural de Ouvidoria Acadêmica - TADS</h1>

            <FormOuvidoria action={registrarManifestacao}>
                <div>
                    <label>Nome: </label>
                    <input type="text" name="nome" required style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px", width: "100%" }} />
                </div>

                <div>
                    <label>Tipo de Manifestação: </label>
                    <select name="tipo" style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px", width: "100%" }}>
                        <option value="Elogio">Elogio</option>
                        <option value="Sugestão">Sugestão</option>
                        <option value="Reclamação">Reclamação</option>
                    </select>
                </div>

                <div>
                    <label>Mensagem: </label>
                    <textarea name="mensagem" required style={{ border: "1px solid #006400", padding: "6px", borderRadius: "4px", width: "100%", minHeight: "80px" }} />
                </div>
            </FormOuvidoria>

            <section>
                <h2 style={{ color: "#006400", fontSize: "20px", marginBottom: "8px" }}>Mural Público de Manifestações</h2>
                <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                    {listaManifestacoes.map((item) => (
                        <li key={item.id}>
                            <strong>{item.nome} ({item.tipo}):</strong> {item.mensagem}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
