"use client";

import { createContext, useContext, useState } from "react";

export const AcessibilidadeContext = createContext();

export function BarraAcessibilidade(){
    const { isAltoContraste, setIsAltoContraste, isFonteAmpliada, setIsFonteAmpliada } = useContext(AcessibilidadeContext);

    return(
        <header style={{ display: "flex", gap: "12px", marginBottom: "24px", paddingBottom: "16px", borderBottom: "2px solid #006400" }}>
            <button onClick={() => setIsAltoContraste(!isAltoContraste)} style={{ backgroundColor: isAltoContraste ? "#facc15" : "#006400", color: isAltoContraste ? "#000000" : "#ffffff", padding: "8px 14px", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}>
                Alto Contraste: {isAltoContraste ? "Ativo" : "Inativo"}
            </button>
            <button onClick={() => setIsFonteAmpliada(!isFonteAmpliada)} style={{ backgroundColor: isAltoContraste ? "#facc15" : "#006400", color: isAltoContraste ? "#000000" : "#ffffff", padding: "8px 14px", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}>
                Tamanho da Fonte: {isFonteAmpliada ? "Ampliada" : "Normal"}
            </button>
        </header>
    )
}

export default function Providers({ children }){
    const [isAltoContraste, setIsAltoContraste] = useState(false);
    const [isFonteAmpliada, setIsFonteAmpliada] = useState(false);

    return(
        <AcessibilidadeContext.Provider value={{ isAltoContraste, setIsAltoContraste, isFonteAmpliada, setIsFonteAmpliada }}>
            <div style={{ padding: "32px", minHeight: "100vh", backgroundColor: isAltoContraste ? "#000000" : "#ffffff", color: isAltoContraste ? "#facc15" : "black", fontSize: isFonteAmpliada ? "22px" : "16px" }}>
                <BarraAcessibilidade />
                {children}
            </div>
        </AcessibilidadeContext.Provider>
    )
}
