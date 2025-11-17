import { useLocalStorage } from "../hooks/useLocalStorage";

export function Governance() {
  const [governanceLog] = useLocalStorage("governanceLog", []);
  const [tasks] = useLocalStorage("tasks", []);
  const [chatHistory] = useLocalStorage("chatHistory", []);
  const [generatedProfile] = useLocalStorage("generatedProfile", null);

  return (
    <div className="page">
      <section className="card">
        <h2>Governança, Ética & Transparência</h2>
        <p className="muted">
          Esta tela mostra como as decisões simuladas da IA foram tomadas: quais regras foram usadas,
          quais dados influenciaram as recomendações e quais limitações existem.
        </p>

        <div className="governance-grid">
          <article className="gov-card">
            <h3>Princípios do sistema</h3>
            <ul className="gov-list">
              <li>
                <strong>Transparência:</strong> as regras de simulação são simples e visíveis no código
                (palavras-chave, perfis, etc.).
              </li>
              <li>
                <strong>Privacidade local:</strong> todos os dados são armazenados apenas no seu
                navegador, via <code>localStorage</code>.
              </li>
              <li>
                <strong>Amplificação, não substituição:</strong> as sugestões são apoio, mas você toma a
                decisão final.
              </li>
              <li>
                <strong>Responsabilidade:</strong> o sistema explica por que uma tarefa foi classificada
                como automatizável ou qual perfil foi gerado.
              </li>
            </ul>
          </article>

          <article className="gov-card">
            <h3>Como as decisões são feitas?</h3>
            <ul className="gov-list">
              <li>
                <strong>Classificação de tarefas:</strong> baseada em palavras-chave que indicam tarefas
                repetitivas (e-mails, planilhas, cadastros) ou humanas (liderar, criar, negociar).
              </li>
              <li>
                <strong>Análises de ambiente:</strong> usam a descrição textual que você fornece, sem
                processamento real de imagem.
              </li>
              <li>
                <strong>Perfil do futuro:</strong> combina sua área, nível e objetivo para montar textos
                pré-definidos adaptados ao seu contexto.
              </li>
              <li>
                <strong>Chat:</strong> responde com variações de textos prontos, personalizados com seu
                nome e área.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="card">
        <h3>Resumo dos dados armazenados localmente</h3>
        <div className="gov-stats">
          <div className="gov-stat">
            <span className="gov-number">{tasks.length}</span>
            <span className="gov-label">tarefas analisadas</span>
          </div>
          <div className="gov-stat">
            <span className="gov-number">{chatHistory.length}</span>
            <span className="gov-label">mensagens no chat</span>
          </div>
          <div className="gov-stat">
            <span className="gov-number">{generatedProfile ? 1 : 0}</span>
            <span className="gov-label">perfil futuro gerado</span>
          </div>
          <div className="gov-stat">
            <span className="gov-number">{governanceLog.length}</span>
            <span className="gov-label">registros de governança</span>
          </div>
        </div>
      </section>

      {governanceLog.length > 0 && (
        <section className="card">
          <h3>Log de decisões recentes da “IA”</h3>
          <p className="muted small">
            Estes registros são criados quando você configura o perfil ou executa ações importantes.
          </p>
          <ul className="gov-log">
            {governanceLog.map((item, idx) => (
              <li key={idx}>
                <span className="small muted">
                  {new Date(item.timestamp).toLocaleString("pt-BR")} · {item.type}
                </span>
                <p>{item.message}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}