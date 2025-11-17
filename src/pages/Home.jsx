import { useLocalStorage } from "../hooks/useLocalStorage";

const AREAS = ["Tecnologia", "Saúde", "Educação", "Indústria", "Criativo", "Outro"];
const LEVELS = ["Estudante", "Júnior", "Pleno", "Sênior"];
const GOALS = ["Crescer na carreira", "Mudar de área", "Empreender com IA", "Aumentar produtividade"];

export function Home({ setProfile, profile }) {
  const [governanceLog, setGovernanceLog] = useLocalStorage("governanceLog", []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const name = form.get("name").trim();
    const area = form.get("area");
    const level = form.get("level");
    const goal = form.get("goal");

    if (!name) return;

    const analysis = generateProfileAnalysis({ name, area, level, goal });
    const synergyScore = generateSynergyScore({ area, level, goal });

    const newProfile = { name, area, level, goal, analysis, synergyScore };
    setProfile(newProfile);

    const newLogEntry = {
      type: "profile_analysis",
      message: `Gerado perfil para ${name} com foco em ${goal} na área de ${area}.`,
      timestamp: new Date().toISOString(),
    };
    setGovernanceLog((prev) => [newLogEntry, ...prev].slice(0, 10));
  };

  if (!profile) {
    return (
      <div className="page page-center">
        <div className="hero">
          <h1>
            IA Colab
            <span className="accent"> · Futuro do Trabalho</span>
          </h1>
          <p className="hero-subtitle">
            Simule um mentor de IA que amplifica o que você tem de único: combinando conversas,
            automação, visão computacional e governança ética.
          </p>
        </div>

        <form className="card form-card" onSubmit={handleSubmit}>
          <h2>Comece configurando seu perfil</h2>
          <label>
            Nome
            <input name="name" placeholder="Seu nome" />
          </label>

          <label>
            Área de atuação
            <select name="area" defaultValue={AREAS[0]}>
              {AREAS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>

          <label>
            Nível
            <select name="level" defaultValue={LEVELS[0]}>
              {LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>

          <label>
            Objetivo principal
            <select name="goal" defaultValue={GOALS[0]}>
              {GOALS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>

          <button className="primary-btn" type="submit">
            Criar meu ambiente de IA
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="grid-2">
        <div className="card">
          <h2>Bem-vindo(a), {profile.name}</h2>
          <p className="muted">
            {profile.level} em {profile.area} • Objetivo: {profile.goal}
          </p>
          <p className="mt-16">{profile.analysis}</p>
        </div>

        <div className="card">
          <h2>Índice de Sinergia Humano + IA</h2>
          <div className="synergy">
            <div className="synergy-circle">
              <span>{profile.synergyScore}%</span>
            </div>
            <p className="muted">
              Quanto maior este índice, maior o potencial de aproveitar IA para remover tarefas
              repetitivas e focar em criatividade, empatia e decisão.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function generateProfileAnalysis({ name, area, level, goal }) {
  return `${name}, como ${level.toLowerCase()} na área de ${area}, seu foco em "${goal}" se conecta diretamente a soluções de IA que unem automação cognitiva e empatia humana. Nosso copiloto vai simular recomendações para que você use IA para liberar tempo e investir no que só você consegue fazer.`;
}

function generateSynergyScore({ area, level, goal }) {
  let base = 60;
  if (area === "Tecnologia" || area === "Criativo") base += 10;
  if (goal.includes("IA")) base += 10;
  if (level === "Estudante" || level === "Júnior") base += 5;
  return Math.min(base, 95);
}