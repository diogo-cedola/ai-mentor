import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function Vision({ profile }) {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const [analysisList, setAnalysisList] = useLocalStorage("environmentInsights", []);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) {
      const preview = URL.createObjectURL(f);
      setFile({ name: f.name, preview });
    }
  };

  const handleAnalyze = (e) => {
    e.preventDefault();

    const text = description.trim();
    const analysisText = generateEnvironmentAnalysis(profile, text);

    const newItem = {
      id: crypto.randomUUID(),
      fileName: file?.name || "Ambiente sem imagem",
      preview: file?.preview || null,
      description: text,
      analysis: analysisText,
      createdAt: new Date().toISOString(),
    };
    setAnalysisList((prev) => [newItem, ...prev].slice(0, 5));
    setDescription("");
    setFile(null);
  };

  return (
    <div className="page">
      <section className="card">
        <h2>Visão Computacional (simulada)</h2>
        <p className="muted">
          Faça upload de uma imagem do seu ambiente (ou imagine um) e descreva brevemente. A “IA” vai
          simular como poderia apoiar você nesse contexto.
        </p>

        <form className="vision-form" onSubmit={handleAnalyze}>
          <div className="vision-inputs">
            <label className="file-input-label">
              <span>Imagem do ambiente (opcional)</span>
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </label>

            <label>
              Descrição rápida do ambiente
              <textarea
                rows={3}
                placeholder="Ex.: Mesa com notebook, dois monitores, caderno, um calendário, ambiente silencioso..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
          </div>

          <div className="vision-footer">
            {file && (
              <div className="vision-preview">
                <p className="small muted">Preview</p>
                <img src={file.preview} alt="Preview" />
              </div>
            )}

            <button className="primary-btn" type="submit">
              Analisar ambiente
            </button>
          </div>
        </form>
      </section>

      {analysisList.length > 0 && (
        <section className="card">
          <h3>Análises recentes</h3>
          <div className="vision-list">
            {analysisList.map((item) => (
              <article key={item.id} className="vision-item">
                <div className="vision-item-header">
                  <strong>{item.fileName}</strong>
                  <span className="small muted">
                    {new Date(item.createdAt).toLocaleString("pt-BR")}
                  </span>
                </div>
                {item.preview && (
                  <div className="vision-item-image">
                    <img src={item.preview} alt={item.fileName} />
                  </div>
                )}
                {item.description && (
                  <p className="small">
                    <span className="muted">Descrição do usuário:</span> {item.description}
                  </p>
                )}
                <p>{item.analysis}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function generateEnvironmentAnalysis(profile, userDesc) {
  const base =
    `Analisando seu ambiente como ${profile.level.toLowerCase()} em ${profile.area}, ` +
    `pensando em como IA pode amplificar seu trabalho e não apenas automatizar tarefas. `;

  let context = "Ele parece equilibrar foco e flexibilidade, ideal para experimentos com ferramentas de IA.";
  const lower = userDesc.toLowerCase();

  if (lower.includes("monitor") || lower.includes("monitores")) {
    context =
      "A presença de múltiplos monitores indica trabalho intenso com informação. IA pode apoiar resumindo textos, organizando dados e sugerindo prioridades visuais.";
  } else if (lower.includes("caderno") || lower.includes("papel")) {
    context =
      "O uso de caderno sugere pensamento analógico forte. IA pode complementar isso transcrevendo anotações, gerando mapas mentais e transformando rascunhos em planos estruturados.";
  } else if (lower.includes("barulho") || lower.includes("ruído")) {
    context =
      "Um ambiente com ruído desafia a concentração. IA pode apoiar com filtros de áudio, resumos das reuniões e automação de follow-ups para você não perder informações importantes.";
  } else if (lower.includes("sala de aula") || lower.includes("escola")) {
    context =
      "Em um contexto educacional, IA pode gerar exemplos personalizados, quizzes e trilhas de estudo adaptadas ao ritmo dos alunos.";
  }

  const suggestion =
    "Como próximo passo, experimente escolher uma tarefa visual do seu dia (ex.: ler dashboards, slides ou relatórios) e testar uma ferramenta de IA para resumir ou reorganizar essas informações.";

  return `${base}${context} ${suggestion}`;
}