import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function Chat({ profile }) {
  const [chatHistory, setChatHistory] = useLocalStorage("chatHistory", []);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMessage = { from: "user", text, at: new Date().toISOString() };
    const aiMessage = {
      from: "ai",
      text: generateAiReply(profile, text),
      at: new Date().toISOString(),
    };

    const updated = [...chatHistory, userMessage, aiMessage];
    setChatHistory(updated);
    setInput("");
  };

  return (
    <div className="page chat-page">
      <div className="card chat-card">
        <h2>Mentor de IA de Carreira</h2>
        <div className="chat-window">
          {chatHistory.length === 0 && (
            <p className="muted">
              Comece perguntando algo como: “Quais habilidades devo aprender para o futuro do
              trabalho?”
            </p>
          )}
          {chatHistory.map((msg, index) => (
            <div key={index} className={`chat-msg ${msg.from}`}>
              <div className="chat-bubble">
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
        <form className="chat-input" onSubmit={handleSend}>
          <input
            placeholder="Digite sua pergunta sobre carreira, IA e futuro do trabalho..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="primary-btn" type="submit">
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}

function generateAiReply(profile, question) {
  const baseIntro = `Pensando em você, ${profile.name}, atuando em ${profile.area} como ${profile.level.toLowerCase()}, aqui vai uma visão simulada de IA: `;
  let body;

  const lower = question.toLowerCase();
  if (lower.includes("habilidad")) {
    body =
      "focar em pensamento crítico, alfabetização em dados, uso prático de ferramentas de IA generativa e colaboração em ambientes híbridos. Combine isso com habilidades humanas como empatia e comunicação.";
  } else if (lower.includes("mudar de área") || lower.includes("transi")) {
    body =
      "comece explorando projetos pequenos que usem IA na sua área atual, enquanto estuda fundamentos de programação, lógica e modelos preditivos. Isso cria uma ponte segura entre o presente e o futuro desejado.";
  } else if (lower.includes("plano") || lower.includes("estudo")) {
    body =
      "um plano de 3 meses pode ser: Mês 1 – fundamentos de IA e ferramentas no dia a dia; Mês 2 – automação de tarefas simples com scripts e APIs; Mês 3 – projeto pessoal integrando IA a um problema real da sua rotina.";
  } else {
    body =
      "o futuro do trabalho será cada vez mais colaborativo entre humanos e máquinas. Use IA para automatizar o que é repetitivo e direcione sua energia para criar, decidir e liderar. Posso sugerir habilidades específicas, se você quiser.";
  }

  return baseIntro + body;
}