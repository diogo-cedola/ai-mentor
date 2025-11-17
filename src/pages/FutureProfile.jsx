import { useLocalStorage } from "../hooks/useLocalStorage";

export function FutureProfile({ profile }) {
  const [generatedProfile, setGeneratedProfile] = useLocalStorage("generatedProfile", null);

  const handleGenerate = () => {
    const futureData = generateFutureProfile(profile);
    setGeneratedProfile({
      ...futureData,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="page">
      <section className="card">
        <h2>Profissional do Futuro (simulação generativa)</h2>
        <p className="muted">
          Gere um cargo do futuro, um resumo de perfil e um plano de estudos de 3 meses, tudo
          personalizado ao seu contexto.
        </p>

        <button className="primary-btn" type="button" onClick={handleGenerate}>
          Gerar meu perfil do futuro
        </button>
      </section>

      {generatedProfile && (
        <section className="card future-card">
          <p className="small muted">
            Última geração: {new Date(generatedProfile.createdAt).toLocaleString("pt-BR")}
          </p>

          <div className="future-section">
            <h3>Cargo do futuro sugerido</h3>
            <p className="accent">{generatedProfile.title}</p>
          </div>

          <div className="future-section">
            <h3>Resumo de perfil</h3>
            <p>{generatedProfile.summary}</p>
          </div>

          <div className="future-section">
            <h3>Plano de estudos de 3 meses</h3>
            <ol className="future-plan">
              {generatedProfile.plan.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.month}</strong>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </div>
  );
}

function generateFutureProfile(profile) {
  const { area, level, goal } = profile;

  let titleBase = "Estratégista de Sinergia Humano–IA";
  if (area === "Tecnologia") titleBase = "Engenheiro(a) de Experiências Assistidas por IA";
  if (area === "Saúde") titleBase = "Especialista em Decisão Clínica Assistida por IA";
  if (area === "Educação") titleBase = "Designer de Aprendizagem Colaborativa com IA";
  if (area === "Indústria") titleBase = "Orquestrador(a) de Operações Cognitivas";
  if (area === "Criativo") titleBase = "Curador(a) de Narrativas Generativas";

  const summary = `${profile.name} atua hoje como ${level.toLowerCase()} em ${area} com o objetivo de "${goal}". `
    + `No futuro próximo, evolui para um papel de ${titleBase}, unindo sensoriamento inteligente, automação cognitiva `
    + `e empatia humana para criar soluções que ampliam, e não substituem, o potencial das pessoas. `
    + `Domina o uso prático de modelos generativos, interfaces conversacionais e sistemas visuais computacionais `
    + `para tomar decisões mais informadas, transparentes e éticas.`;

  const plan = [
    {
      month: "Mês 1 – Fundamentos e ferramentas",
      description:
        "Revisar conceitos básicos de IA, aprender a usar pelo menos duas ferramentas de IA generativa no dia a dia (texto/imagem) e praticar automatizações simples (ex.: e-mails, resumos).",
    },
    {
      month: "Mês 2 – Automação cognitiva na rotina",
      description:
        "Escolher um processo real do seu estudo/trabalho e mapear o que pode ser automatizado. Criar pequenos fluxos: usar IA para análise de dados, apoio à escrita, apoio a reuniões e organização de conhecimento.",
    },
    {
      month: "Mês 3 – Projeto de impacto",
      description:
        "Construir um mini-projeto que integre IA à sua área: um protótipo de assistente, um dashboard inteligente, um fluxo de atendimento assistido ou um guia interativo. Documentar o impacto e as limitações éticas.",
    },
  ];

  return {
    title: titleBase,
    summary,
    plan,
  };
}