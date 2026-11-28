# RELATÓRIO DE TRANSPARÊNCIA E AUDITORIA DE IA GENERATIVA

- **Identificação da Questão:** Questão Prática Nº: [ 2 ]
- **Estudante:** Matheus Felipe Dias da Silva
- **R.A.:** 41511
- **Ferramentas de IA Utilizadas:** [ ] ChatGPT  [ ] GitHub Copilot  [ ] Claude  [X] Gemini  [ ] Outra: ___
- **Versão / Modelo Específico:** Gemini 4 Argon High

---

## 1. HISTÓRICO COMPLETO DE PROMPTS ENVIADOS À IA:
*(Transcrição literal e cronológica dos comandos executados)*

- **Prompt 1:**
  > "Já escrevi a base do meu Client Component em `app/projetos/page.jsx` com os estados `useState` (`isNome`, `isArea`, `isPrazo`, `isProjetos`, `isBusca`, `isFiltroArea`), a função `cadastrarProjeto` e o HTML do formulário. Como adiciono no input de nome a validação acessível em tempo real (menos de 5 caracteres) exibindo borda vermelha, `aria-invalid=\"true\"` e vinculando a mensagem de erro com `aria-describedby`?"

- **Prompt 2:**
  > "Preciso adicionar a filtragem reativa da lista de projetos por texto de busca (`isBusca`) e área temática (`isFiltroArea`) envolvida no hook `useMemo`, além da persistência no `localStorage` com `useEffect`, mantendo o padrão de estilos em verde (`#006400`) e fundo branco."

- **Prompt 3 (refinamento/correção):**
  > "Aqui dei recarga após cadastrar deixando informações inseridas e sumiram os projetos criados no `localStorage`. Como corrigir o `useEffect` para não sobrescrever os dados salvos ao recarregar a página?"

---

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE:

- **Blocos gerados integralmente pela IA:**
  - Linhas **11**, **16 a 26**, **44 a 49**, **63 a 72** e **93 a 116** do arquivo `app/projetos/page.jsx` *(persistência no `localStorage` via `useEffect` com flag `isCarregado`, filtragem otimizada com `useMemo`, atributos WAI-ARIA `aria-invalid` e `aria-describedby="erro-nome"` e listagem dos projetos filtrados)*.

- **Blocos gerados por IA e modificados pelo aluno:**
  - Linhas **52 a 57**, **59**, **65 a 69**, **77**, **87** e **90** do arquivo `app/projetos/page.jsx`.
  - **Descrição das alterações manuais:**
    A IA gerou os objetos de estilização inline (`style={{ ... }}`) para os campos e para a borda dinâmica de erro (`border: isNome.length < 5 ? "2px solid red" : "1px solid #006400"`). Ajustei manualmente a organização/quebra de linha dos estilos e padronizei os nomes das variáveis de estado (`isNome`, `isArea`, `isPrazo`) dentro da função `cadastrarProjeto` e nos eventos `onChange={(proj) => ...}`.

- **Blocos de autoria 100% exclusiva do estudante:**
  - Linhas **1 a 10**, **13 a 14**, **28 a 42** e **51 a 91** (estrutura HTML/JSX e lógica do formulário) do arquivo `app/projetos/page.jsx` *(diretiva `"use client"`, importações dos hooks, declaração dos 6 estados `useState` do formulário e filtros, implementação completa da função `cadastrarProjeto(proj)` e estrutura de inputs/select do formulário controlado)*.

---

## 3. AUDITORIA E JUSTIFICATIVA TÉCNICA DO ESTUDANTE:

- **A IA cometeu erros de compilação ou sugeriu APIs legadas (ex: Pages Router em vez de App Router)?**
  [X] Sim  [ ] Não

  **Em caso afirmativo, qual foi o erro e como você o solucionou?**
  Na primeira implementação dos hooks `useEffect` para o `localStorage`, ao recarregar a página manualmente (F5), o segundo `useEffect` executava na montagem inicial com `isProjetos` ainda vazio (`[]`), sobrescrevendo e apagando os projetos já salvos no navegador. Identifiquei o erro ao testar a recarga após cadastrar projetos e o solucionei com a adição do estado de controle `isCarregado`, garantindo que o `localStorage.setItem` só execute após a leitura inicial do `localStorage.getItem` ter sido concluída.

- **Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**
  Foi testado a digitação de nomes com menos de 5 caracteres no formulário controlado por useState para verificar em tempo real a borda vermelha de alerta junto com o uso do aria-invalid = "true" e a mensagem de erro vinculada pelo aria-describedby, o filtro de busca e área temática foi testado utilizando o useMemo depurando o array de dependências sem colocar os estados de digitação do formulário para evitar reexecuções pesadas durante o preenchimento, e para a persistência de dados foi utilizado o useEffect salvando e carregando os projetos no localStorage mesmo após recargas manuais da página. Cumprindo os requisitos do enunciado.
