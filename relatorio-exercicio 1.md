# RELATÓRIO DE TRANSPARÊNCIA E AUDITORIA DE IA GENERATIVA

- **Identificação da Questão:** Questão Prática Nº: [ 1 ]
- **Estudante:** Matheus Felipe Dias da Silva
- **R.A.:** 41511
- **Ferramentas de IA Utilizadas:** [ ] ChatGPT  [ ] GitHub Copilot  [ ] Claude  [X] Gemini  [ ] Outra: ___
- **Versão / Modelo Específico:** Gemini 4 Argon High

---

## 1. HISTÓRICO COMPLETO DE PROMPTS ENVIADOS À IA:
*(Transcrição literal e cronológica dos comandos executados)*

- **Prompt 1:**
  > "No Next.js App Router, já estruturei minha barra lateral em `app/cursos/layout.jsx` com `useState` e `<Link>`. Pode gerar os estilos inline (`style`) para fazer a transição de largura entre expandido e recolhido e posicionar o `{children}` ao lado?"

- **Prompt 2:**
  > "Na página `app/cursos/[id]/page.jsx`, como faço para aguardar e capturar a propriedade assíncrona `params` em um Server Component no Next.js 16 e disparar a função `notFound()` do `next/navigation` caso o ID da URL não exista no meu catálogo `infoCursos`?"

- **Prompt 3 (refinamento/correção):**
  > "Quero trocar o fundo da página de preto para branco e deixar uma questão de '1 issue' que apareceu no `await params` resolvida."

---

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE:

- **Blocos gerados integralmente pela IA:**
  - Linhas **24 a 30, 49 a 51** do arquivo `app/cursos/[id]/page.jsx` *(declaração assíncrona do Server Component com captura `const { id } = await params;` e verificação `if (!curso) { notFound(); }`)*.

- **Blocos gerados por IA e modificados pelo aluno:**
  - Linhas **12 a 34** e **41 a 57** do arquivo `app/cursos/layout.jsx` e linhas **34, 37, 41 a 43 e 47 a 48** do arquivo `app/cursos/[id]/page.jsx`.
  - **Descrição das alterações manuais:**
    A IA auxiliou na geração dos blocos de estilização inline (`style={{ ... }}`) para o posicionamento em Flexbox e transições da barra lateral. Alterei manualmente as cores da interface para tons de verde (`"green"` e `"#006400"`) com fundo branco (`"#ffffff"`) e texto escuro, substituí o texto do botão de alternância por `"X"` (quando expandido) e `"☰"` (quando recolhido), e personalizei os textos e títulos exibidos (`"Cursos do TADS"`).

- **Blocos de autoria 100% exclusiva do estudante:**
  - Linhas **1 a 11** e **36 a 53** do arquivo `app/cursos/layout.jsx` *(importações, criação da lista `Cursos`, controle de estado `isExpandido` com `useState` e estrutura de navegação `<nav>` com `<Link prefetch={true}>`)*.
  - Linhas **1 a 23** e **32 a 48 e 52 a 56** do arquivo `app/cursos/[id]/page.jsx` *(modelagem completa do objeto `infoCursos` com cargas horárias de 51 horas referentes ao curso, ementas das disciplinas do TADS e lista de pré-requisitos e a estrutura HTML/JSX para renderização dos dados)*.

---

## 3. AUDITORIA E JUSTIFICATIVA TÉCNICA DO ESTUDANTE:

- **A IA cometeu erros de compilação ou sugeriu APIs legadas (ex: Pages Router em vez de App Router)?**
  [X] Sim  [ ] Não

  **Em caso afirmativo, qual foi o erro e como você o solucionou?**
  Durante a execução no Next.js 16.4, o overlay de desenvolvimento apontou 1 issue na linha `const { id } = await params;` devido à opção `cacheComponents: true` que vem habilitada por padrão no `next.config.ts` (exigindo `<Suspense>` ou `generateStaticParams` ao acessar APIs dinâmicas de runtime). O problema foi diagnosticado e solucionado ajustando o `next.config.ts` e garantindo a prop `key={curso.id}` na listagem de links do layout.

- **Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**
  A solução e partes geradas foram testadas de acordo com o enunciado da questão, navegando entre as pages já definidas com IDs, e tentando ir além para uso do notFound(), o botão de alternância visual foi testado expandido e não expandido também mantendo seu useState ao entrar em cada curso, o <Link> foi utilizado com prefetching = true para carregar em segundo plano para evitar lentidões e carregamentos desnecessários, e para os parametros assincronos foi utilizado a funcao await params para capturar o id da url. Cumprindo os requisitos do enunciado.
