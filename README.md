# IA Colab – Soluções Disruptivas de IA para o Futuro do Trabalho

Aplicação web desenvolvida em **React JS + Vite** que **simula** uma solução de Inteligência Artificial focada no **futuro do trabalho**.

O objetivo é demonstrar, de forma prática e visual, como IA pode:
- apoiar decisões de carreira,
- automatizar tarefas cognitivas repetitivas,
- interpretar ambientes de trabalho (de forma simulada),
- gerar perfis profissionais do futuro,
- e manter **governança e transparência** sobre as decisões.

> Importante: não há uso de modelos reais de Machine Learning.  
> Toda a “IA” é simulada com **regras de negócio em código** e personalização baseada no perfil do usuário.  
> A persistência de dados é feita **localmente no navegador** usando `localStorage`.

---

## 1. Tecnologias utilizadas

- [Vite](https://vitejs.dev/) (template React)
- [React](https://react.dev/)
- JavaScript (ES6+)
- CSS puro para estilização
- `localStorage` para persistência de dados no navegador

---

## 2. Pré-requisitos

Antes de começar, você precisa ter instalado na máquina:

- [Node.js](https://nodejs.org/) (versão 16+ recomendada)
- [npm](https://www.npmjs.com/) (gerenciador de pacotes que já vem junto com o Node)

Para verificar se estão instalados, rode no terminal:

```bash
node -v
npm -v
```

Se aparecerem as versões, você já pode seguir.

---

## 3. Como configurar o ambiente

### 3.1. Clonar o repositório

No terminal, navegue até a pasta onde deseja colocar o projeto e execute:

```bash
git clone https://github.com/diogo-cedola/ai-mentor.git
```

Depois, entre na pasta do projeto:

```bash
cd ia-mentor
```

---

### 3.2. Instalar as dependências

Dentro da pasta do projeto, execute:

```bash
npm install
```

Esse comando:
- lê o arquivo `package.json`,
- baixa e instala todas as dependências necessárias para rodar o projeto.

Aguarde o comando finalizar antes de continuar.

---

## 4. Como rodar o projeto em modo desenvolvimento

Depois de instalar as dependências, execute:

```bash
npm run dev
```

O Vite vai iniciar um servidor de desenvolvimento e mostrar um endereço no terminal, parecido com:

```bash
  VITE vX.X.X  ready in XXXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4.1. Acessar no navegador

Abra o navegador e vá até:

- [http://localhost:5173/](http://localhost:5173/)

Você verá a interface do **IA Colab** rodando localmente.

> Sempre que você alterar algum arquivo do projeto, o Vite recarrega a página automaticamente (hot reload).

---

## 5. Estrutura principal do projeto

Pasta principal do código-fonte:

- `src/`
  - `main.jsx` – ponto de entrada do React.
  - `App.jsx` – componente raiz com navegação entre telas.
  - `hooks/useLocalStorage.js` – hook customizado para integrar React + `localStorage`.
  - `components/`
    - `Navbar.jsx` – navegação principal entre as páginas.
  - `pages/`
    - `Home.jsx` – onboarding do perfil + dashboard geral.
    - `Chat.jsx` – chat com o “mentor de IA”.
    - `Automation.jsx` – simulador de automação cognitiva de tarefas.
    - `Vision.jsx` – “visão computacional” simulada (ambiente de trabalho).
    - `FutureProfile.jsx` – geração simulada de cargo do futuro, resumo de perfil e plano de estudos.
    - `Governance.jsx` – explicação de regras, ética e log de decisões.
  - `styles/global.css` – estilos globais e layout visual.

---

## 6. Como funciona a simulação de IA

### 6.1. Sem modelos de ML reais

- Não há uso de APIs externas de IA ou modelos de Machine Learning.
- Toda a “inteligência” é construída com:
  - **Regras simples** (if/else, palavras-chave),
  - **Personalização** com base nos dados do usuário (área, nível, objetivo),
  - **Textos gerados via código** (strings montadas dinamicamente).

### 6.2. Persistência com `localStorage`

Os dados são guardados direto no navegador, por exemplo:

- `profile` – informações do usuário (nome, área, nível, objetivo, análise).
- `tasks` – tarefas analisadas pela tela de Automação.
- `chatHistory` – Histórico de mensagens do chat.
- `environmentInsights` – análises simuladas do ambiente de trabalho.
- `generatedProfile` – cargo do futuro, resumo de perfil e plano de estudos.
- `governanceLog` – log de ações importantes para a tela de Governança.

Isso significa que:
- os dados são **mantidos** mesmo se você atualizar a página,
- eles são **locais à máquina/navegador** (não vão para nenhum servidor externo).

Se quiser “resetar” a aplicação, basta limpar os dados do site em:
- Ferramentas do navegador → Limpar dados do site / Limpar localStorage, ou
- Abrir o DevTools (F12) → Application → Local Storage → apagar as chaves.

---

## 7. Scripts disponíveis

No arquivo `package.json` você terá scripts como:

- `npm run dev`  
  Roda o projeto em modo desenvolvimento com Vite.

- `npm run build`  
  Gera a versão otimizada para produção (pasta `dist/`).

- `npm run preview`  
  Sobe um servidor para visualizar o build de produção localmente.

Os scripts principais para a disciplina são:

```bash
npm install
npm run dev
```

---

## 8. Fluxo de uso (para apresentação)

Sugestão para demonstrar o projeto na entrega:

1. **Onboarding**
   - Abrir o site, preencher nome, área, nível e objetivo.
   - Mostrar a análise gerada e o “Índice de Sinergia Humano + IA”.

2. **Chat**
   - Fazer perguntas sobre carreira e futuro do trabalho.
   - Mostrar que as respostas se adaptam ao perfil.

3. **Automação Cognitiva**
   - Adicionar tarefas típicas (ex.: “responder e-mails”, “liderar reunião”).
   - Mostrar a classificação de “alta/média/baixa chance de automação”.

4. **Visão Computacional (simulada)**
   - Fazer upload de uma imagem ou descrever o ambiente.
   - Mostrar a análise gerada com base na descrição.

5. **Perfil do Futuro**
   - Gerar o cargo do futuro, resumo de perfil e plano de estudos.
   - Enfatizar que é tudo gerado via regras (simulando modelos generativos).

6. **Governança**
   - Explicar os princípios de transparência, privacidade local e amplificação humana.
   - Mostrar os contadores de dados e o log de decisões.

---

## 9. Problemas comuns

- **Erro de porta ocupada (5173)**
  - Feche outros projetos Vite/React que estejam rodando ou informe uma porta diferente com:
    ```bash
    npm run dev -- --port 5174
    ```

- **Erro ao rodar `npm install`**
  - Verifique se o Node está atualizado (`node -v`).
  - Apague a pasta `node_modules` e tente novamente.

---

## 10. Como adaptar para o trabalho em grupo

- Cada integrante pode ficar responsável por um conjunto de telas:
  - Pessoa 1: `Home`, `Chat`
  - Pessoa 2: `Automation`, `Vision`
  - Pessoa 3: `FutureProfile`, `Governance`, estilos (`global.css`)
- No final, integrar tudo em um único repositório e garantir que:
  - `npm install`
  - `npm run dev`
  funcionem sem erros.