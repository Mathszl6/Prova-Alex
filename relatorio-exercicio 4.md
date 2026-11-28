# RELATÓRIO DE TRANSPARÊNCIA E AUDITORIA DE IA GENERATIVA

- **Identificação da Questão:** Questão Prática Nº: [ 4 ]
- **Estudante:** Matheus Felipe Dias da Silva
- **R.A.:** 41511
- **Ferramentas de IA Utilizadas:** [ ] ChatGPT  [ ] GitHub Copilot  [ ] Claude  [X] Gemini  [ ] Outra: ___
- **Versão / Modelo Específico:** Gemini 4 Argon High

---

## 1. HISTÓRICO COMPLETO DE PROMPTS ENVIADOS À IA:
*(Transcrição literal e cronológica dos comandos executados)*

- **Prompt 1:**
  > "Já estruturei o array `listaManifestacoes`, os campos do formulário (`nome`, `tipo`, `mensagem`) e a listagem do mural em `app/ouvidoria/page.jsx`. Como implemento a Server Action assíncrona com a diretiva `\"use server\"` no escopo do servidor para capturar o `FormData`, validar se a mensagem tem no mínimo 10 caracteres retornando um objeto de erro e disparar `revalidatePath('/ouvidoria')`?"

- **Prompt 2:**
  > "Como faço para evitar o recarregamento clássico da página HTML durante a submissão do formulário e fornecer o feedback visual no botão de envio (desabilitando o botão e alterando o texto para 'Registrando manifestação...') enquanto a Server Action estiver pendente?"

- **Prompt 3 (refinamento/correção):**
  > "Mantenha a formatação em linha única como escrevi no meu arquivo e aplique o mesmo padrão visual nas cores verde (`#006400`) e fundo branco."

---

## 2. MAPEAMENTO DE AUTORIA NO CÓDIGO FONTE:

- **Blocos gerados integralmente pela IA:**
  - Linhas **1 a 2** e **6 a 28** do arquivo `app/ouvidoria/page.jsx` *(importação de `revalidatePath`, declaração da Server Action `registrarManifestacao` com `"use server"`, captura do `FormData`, validação de mínimo de 10 caracteres retornando `{ erro: ... }`, inserção em `listaManifestacoes` e chamada de `revalidatePath("/ouvidoria")`)*.
  - Linhas **1 a 21** do arquivo auxiliar `app/ouvidoria/formouvidoria.jsx` *(Client Component com o hook `useActionState` do React 19 para interceptar a `action` do formulário sem recarregar a página, exibir o erro retornado pelo servidor e controlar o estado `pendente` do botão)*.

- **Blocos gerados por IA e modificados pelo aluno:**
  - Linhas **32 a 33**, **38**, **43**, **52** e **57 a 58** do arquivo `app/ouvidoria/page.jsx` e linhas **9**, **13** e **16** do arquivo `app/ouvidoria/formouvidoria.jsx`.
  - **Descrição das alterações manuais:**
    A IA auxiliou na geração dos objetos de estilo inline (`style={{ ... }}`) dos campos do formulário e do botão de submissão. Padronizei manualmente as cores para verde (`"#006400"`), fundo branco (`"#ffffff"`) e cinza quando desabilitado (`"#6b7280"`), além de manter a escrita dos elementos e atributos em linha única conforme meu padrão de código.

- **Blocos de autoria 100% exclusiva do estudante:**
  - Linhas **4** e **30 a 68** (repositório inicial em memória e estrutura HTML/JSX da página, campos do formulário e mural público) do arquivo `app/ouvidoria/page.jsx` *(criação do array `listaManifestacoes`, estrutura dos campos `nome`, `tipo` com `Elogio`, `Sugestão` e `Reclamação`, `mensagem` e renderização da lista do mural público)*.

---

## 3. AUDITORIA E JUSTIFICATIVA TÉCNICA DO ESTUDANTE:

- **A IA cometeu erros de compilação ou sugeriu APIs legadas (ex: Pages Router em vez de App Router)?**
  [ ] Sim  [X] Não

  **Em caso afirmativo, qual foi o erro e como você o solucionou?**
  

- **Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**
  A solução e partes geradas foram testadas de acordo com o enunciado da questão, enviando primeiro uma mensagem com menos de 10 caracteres no formulário para confirmar a validação no servidor com `"use server"` retornando o objeto de erro na tela, e em seguida enviando manifestações válidas onde foi verificado o botão sendo desabilitado e alterando o texto para "Registrando manifestação..." enquanto a promessa estava pendente, utilizando a propriedade `action` integrada ao hook `useActionState` para interceptar o envio via transição assíncrona do React atualizando a lista em memória instantaneamente com o `revalidatePath('/ouvidoria')`. Cumprindo os requisitos do enunciado.
