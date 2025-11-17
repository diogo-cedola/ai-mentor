import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function Automation({ profile }) {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [input, setInput] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const classification = classifyTask(text);
    const newTask = {
      id: crypto.randomUUID(),
      text,
      ...classification,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setInput("");
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="page">
      <section className="card">
        <h2>Automação Cognitiva da Rotina</h2>
        <p className="muted">
          Liste atividades do seu dia a dia. A “IA” vai simular quais têm maior chance de automação e
          como isso libera tempo para o que só você pode fazer.
        </p>

        <form className="automation-form" onSubmit={handleAddTask}>
          <input
            placeholder="Ex.: Responder e-mails, analisar planilhas, atender clientes..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="primary-btn" type="submit">
            Analisar tarefa
          </button>
        </form>
      </section>

      <section className="card">
        <h3>Tarefas analisadas</h3>
        {tasks.length === 0 && (
          <p className="muted">
            Nenhuma tarefa ainda. Adicione uma acima para ver a simulação de automação cognitiva.
          </p>
        )}
        <div className="task-list">
          {tasks.map((task) => (
            <article key={task.id} className="task-card">
              <div className="task-header">
                <span className="task-text">{task.text}</span>
                <span className={`task-label level-${task.level}`}>
                  {task.level === "alta"
                    ? "Alta chance de automação"
                    : task.level === "media"
                    ? "Média chance de automação"
                    : "Baixa chance de automação"}
                </span>
              </div>
              <p className="muted small">{task.reason}</p>
              <p className="small">
                Sugestão de uso do tempo liberado:{" "}
                <span className="accent">
                  {task.suggestion ||
                    `Aprofundar habilidades humanas como criatividade, empatia e visão sistêmica em ${profile.area}.`}
                </span>
              </p>
              <button className="ghost-btn small" onClick={() => handleDelete(task.id)}>
                Remover
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function classifyTask(text) {
  const lower = text.toLowerCase();

  const repetitiveKeywords = [
    "e-mail",
    "email",
    "relatório",
    "relatorio",
    "planilha",
    "excel",
    "cadastro",
    "digitar",
    "lançar",
    "lançamentos",
    "organizar arquivos",
    "preencher",
  ];
  const humanKeywords = [
    "liderar",
    "liderança",
    " negociar",
    "reunião",
    "reuniao",
    "atender",
    "ensinar",
    "orientar",
    "criar",
    "criação",
    "planejar",
  ];

  let level = "media";
  let reason =
    "Esta tarefa mistura aspectos repetitivos com decisões humanas. A automação pode apoiar, mas não substituir totalmente.";
  let suggestion =
    "Usar o tempo parcialmente liberado para aprender mais sobre IA aplicada à sua área e desenvolver projetos práticos.";

  const hasRepetitive = repetitiveKeywords.some((k) => lower.includes(k));
  const hasHuman = humanKeywords.some((k) => lower.includes(k));

  if (hasRepetitive && !hasHuman) {
    level = "alta";
    reason =
      "A descrição sugere uma tarefa repetitiva, padronizável e baseada em regras, ideal para automação com IA e scripts.";
    suggestion =
      "Direcionar o tempo para aprendizado contínuo e soft skills como comunicação, criatividade e visão de produto.";
  } else if (!hasRepetitive && hasHuman) {
    level = "baixa";
    reason =
      "A tarefa depende fortemente de empatia, interpretação de contexto e tomada de decisão, onde humanos continuam centrais.";
    suggestion =
      "Aproveitar IA como suporte (insights, resumos, simulações), mas manter você no controle da decisão final.";
  }

  return { level, reason, suggestion };
}