# RELATÓRIO DE TRANSPARÊNCIA E AUDITORIA DE IA GENERATIVA

- **Identificação da Questão:** Questão Prática Nº: [ 3 ]
- **Estudante:** Matheus Felipe Dias da Silva
- **R.A.:** 41511
- **Ferramentas de IA Utilizadas:** [ ] ChatGPT  [ ] GitHub Copilot  [ ] Claude  [X] Gemini  [ ] Outra: ___
- **Versão / Modelo Específico:** Gemini 4 Argon High

---

## 1. HISTÓRICO COMPLETO DE PROMPTS ENVIADOS À IA:
*(Transcrição literal e cronológica dos comandos executados)*

- **Prompt 1:**
  > "Já escrevi os dados de `metricasRapidas` e `relatorioEvasao` e a estrutura das funções em `app/dashboard/page.jsx` e `app/dashboard/loading.jsx`. Como adiciono a simulação assíncrona via `Promise` e `setTimeout` com atraso de 500ms no componente principal do Dashboard (Bloco A) e 3 segundos (3000ms) no componente `BlocoEvasao` (Bloco B)?"

- **Prompt 2:**
  > "Como isolo o `BlocoEvasao` utilizando `<Suspense fallback={<SkeletonEvasao />}>` para que o Bloco B seja transmitido via streaming sem bloquear a renderização do Bloco A, mantendo o padrão de estilos nas cores verde (`#006400`) e fundo branco?"

- **Prompt 3 (refinamento/correção):**
  > "Mantenha a formatação exata de como escrevi o código nos componentes e ajuste o nome da função do esqueleto visual para `SkeletonEvasao` conforme pedido no enunciado."

---

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE:

- **Blocos gerados integralmente pela IA:**
  - Linhas **1**, **24 a 25**, **41 a 42** e **55 a 57** do arquivo `app/dashboard/page.jsx` *(importação do `Suspense`, declaração `async` com simulação de latência via `await new Promise((resolve) => setTimeout(resolve, 3000))` e `500`ms, e encapsulamento do Bloco B com `<Suspense fallback={<SkeletonEvasao />}>`)*.

- **Blocos gerados por IA e modificados pelo aluno:**
  - Linhas **3 e 4** do arquivo `app/dashboard/loading.jsx` e linhas **18 a 19**, **28 a 30** e **45 a 52** do arquivo `app/dashboard/page.jsx`.
  - **Descrição das alterações manuais:**
    A IA auxiliou na geração dos estilos inline (`style={{ ... }}`) para os cartões de métricas e a borda tracejada do skeleton (`border: "2px dashed #006400"`). Personalizei manualmente as cores para verde (`"#006400"`), fundo branco (`"#ffffff"`) e texto preto, defini os valores e textos exibidos no skeleton (`"Carregando Relatório Histórico de Evasão...(Aguarde 3s)"`) e renomeei a função `SkeletonDashboard` para `SkeletonEvasao`.

- **Blocos de autoria 100% exclusiva do estudante:**
  - Linhas **1 a 7** (estrutura do componente `CarregandoDashboard`) do arquivo `app/dashboard/loading.jsx`.
  - Linhas **3 a 22**, **27 a 39** e **44 a 54** (dados e estrutura HTML/JSX) do arquivo `app/dashboard/page.jsx` *(definição do objeto `metricasRapidas`, modelagem da lista `relatorioEvasao` com semestres, taxas e motivos de evasão, e estruturação JSX dos blocos A e B e do componente de esqueleto)*.

---

## 3. AUDITORIA E JUSTIFICATIVA TÉCNICA DO ESTUDANTE:

- **A IA cometeu erros de compilação ou sugeriu APIs legadas (ex: Pages Router em vez de App Router)?**
  [ ] Sim  [X] Não

  **Em caso afirmativo, qual foi o erro e como você o solucionou?**


- **Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**
  A solução e partes geradas foram testadas de acordo com o enunciado da questão, acessando e recarregando a rota `/dashboard` no navegador onde foi possível confirmar visualmente primeiro o feedback imediato do arquivo `loading.jsx` durante os 500ms iniciais, logo em seguida o Bloco A (Métricas Rápidas) apareceu instantaneamente na tela sem ser bloqueado pela demora do Bloco B, enquanto no lugar do Bloco B foi exibido o componente `<SkeletonEvasao />` dentro da barreira de `<Suspense>` até que a Promise de 3 segundos terminasse e o Relatório Histórico de Evasão fosse transmitido via streaming. Cumprindo os requisitos do enunciado.
