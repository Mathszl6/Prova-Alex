# RELATÓRIO DE TRANSPARÊNCIA E AUDITORIA DE IA GENERATIVA

- **Identificação da Questão:** Questão Prática Nº: [ 5 ]
- **Estudante:** Matheus Felipe Dias da Silva
- **R.A.:** 41511
- **Ferramentas de IA Utilizadas:** [ ] ChatGPT  [ ] GitHub Copilot  [ ] Claude  [X] Gemini  [ ] Outra: ___
- **Versão / Modelo Específico:** Gemini 4 Argon High

---

## 1. HISTÓRICO COMPLETO DE PROMPTS ENVIADOS À IA:
*(Transcrição literal e cronológica dos comandos executados)*

- **Prompt 1:**
  > "Já escrevi os estados `isAltoContraste` e `isFonteAmpliada` com os botões em `app/providers.jsx`, a lista de comunicados em `app/portal/servico.jsx` e a página `app/portal/page.jsx`. Como implemento o `AcessibilidadeContext` com `createContext` e `useContext` encapsulando o Server Component através da propriedade `children` sem transformá-lo em Client Component?"

- **Prompt 2:**
  > "Como protejo o módulo `app/portal/servico.jsx` contra vazamento para o cliente usando `import 'server-only';` e aplico os estilos dinâmicos de Alto Contraste (fundo escuro e texto em destaque) e Tamanho da Fonte (Normal/Ampliada) no `app/providers.jsx` mantendo o padrão verde (`#006400`) e branco?"

- **Prompt 3 (refinamento/correção):**
  > "Mantenha a formatação em linha única como escrevi nos três arquivos e separe a barra de ferramentas de acessibilidade no topo consumindo o contexto via `useContext(AcessibilidadeContext)`."

---

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE:

- **Blocos gerados integralmente pela IA:**
  - Linha **1** do arquivo `app/portal/servico.jsx` *(diretiva de proteção `import 'server-only';`)*.
  - Linhas **5**, **7 a 8** e **27 a 32** do arquivo `app/providers.jsx` *(criação do `AcessibilidadeContext` com `createContext()`, consumo via `useContext(AcessibilidadeContext)` na barra de ferramentas e encapsulamento com `<AcessibilidadeContext.Provider>` renderizando `{children}`)*.
  - Linhas **1**, **8** e **21** do arquivo `app/portal/page.jsx` *(composição híbrida envolvendo o conteúdo do Server Component com `<Providers>...</Providers>`)*.

- **Blocos gerados por IA e modificados pelo aluno:**
  - Linhas **11**, **12**, **15** e **28** do arquivo `app/providers.jsx` e linhas **9**, **12** e **13** do arquivo `app/portal/page.jsx`.
  - **Descrição das alterações manuais:**
    A IA auxiliou na geração dos objetos de estilo inline (`style={{ ... }}`) e na lógica condicional ternária para alternar as cores do modo Alto Contraste (`"#000000"` e `"#facc15"`) e Tamanho da Fonte (`"22px"` e `"16px"`). Mantive o padrão de cores verde (`"#006400"`) e fundo branco (`"#ffffff"`) do projeto e a escrita dos atributos em linha única.

- **Blocos de autoria 100% exclusiva do estudante:**
  - Linhas **3 a 11** do arquivo `app/portal/servico.jsx` *(modelagem do array `listaComunicados` com os comunicados internos do IFMS e função `buscarComunicados()`)*.
  - Linhas **1 a 3**, **10 a 20** (estrutura HTML/JSX dos botões de alternância) e **22 a 25** (declaração do componente `Providers` e estados `isAltoContraste` e `isFonteAmpliada` com `useState`) do arquivo `app/providers.jsx`.
  - Linhas **2 a 7** e **9 a 20** (busca de dados no servidor e estrutura HTML/JSX do mural de avisos) do arquivo `app/portal/page.jsx`.

---

## 3. AUDITORIA E JUSTIFICATIVA TÉCNICA DO ESTUDANTE:

- **A IA cometeu erros de compilação ou sugeriu APIs legadas (ex: Pages Router em vez de App Router)?**
  [ ] Sim  [X] Não

  **Em caso afirmativo, qual foi o erro e como você o solucionou?**
  

- **Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**
  A solução e partes geradas foram testadas de acordo com o enunciado da questão, acessando a rota `/portal` no navegador e alternando os botões da barra de ferramentas de acessibilidade no topo para verificar em tempo real a ativação do Alto Contraste e do Tamanho da Fonte Ampliada através do `AcessibilidadeContext` sem recarregar o mural de avisos gerado no servidor via propriedade `children`, e para comprovar a barreira de segurança do `import 'server-only'` foi testada a importação proposital do módulo `servico.jsx` dentro do arquivo cliente `providers.jsx`, verificando que o compilador do Next.js bloqueia imediatamente a execução com erro de build impedindo o vazamento de código do servidor para o cliente. Cumprindo os requisitos do enunciado.
