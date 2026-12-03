
import { useEffect, useState } from "react";

function App() {
  const [usuario, setUsuario] = useState(null);
  const [materias, setMaterias] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function buscarMaterias() {
    const resposta = await fetch("/api/subjects", {
      credentials: "include"
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.message || "Erro ao carregar matérias.");
    }

    setMaterias(dados.data || dados);
  }

  async function verificarSessao() {
    try {
      const resposta = await fetch("/api/auth/me", {
        credentials: "include"
      });

      if (resposta.ok) {
        const dados = await resposta.json();
        setUsuario(dados.user);
        await buscarMaterias();
      }
    } catch (error) {
      setErro("Não foi possível conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  }

  async function entrar(evento) {
    evento.preventDefault();
    setErro("");

    try {
      const resposta = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.message || "Não foi possível entrar.");
      }

      setUsuario(dados.user);
      setPassword("");
      await buscarMaterias();
    } catch (error) {
      setErro(error.message);
    }
  }

  async function sair() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include"
      });

      setUsuario(null);
      setMaterias([]);
    } catch (error) {
      setErro("Não foi possível encerrar a sessão.");
    }
  }

  useEffect(() => {
    verificarSessao();
  }, []);

  if (carregando) {
    return <main className="container">Carregando...</main>;
  }

  if (!usuario) {
    return (
      <main className="container">
        <header className="header">
          <h1>ORGANIZAIF</h1>
          <p>Consulta de matérias</p>
        </header>

        <section className="content">
          <h2>Entrar</h2>
          <p>Acesse sua conta para consultar suas matérias.</p>

          <form onSubmit={entrar}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button type="submit">Entrar</button>
          </form>

          {erro && <div className="error">{erro}</div>}
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="header">
        <h1>ORGANIZAIF</h1>
        <p>Consulta de matérias cadastradas</p>
      </header>

      <section className="content">
        <div className="section-header">
          <div>
            <h2>Minhas matérias</h2>
            <p>Olá, {usuario.name}!</p>
          </div>

          <button onClick={sair}>Sair</button>
        </div>

        {erro && <div className="error">{erro}</div>}

        {materias.length === 0 ? (
          <p className="empty">Nenhuma matéria cadastrada.</p>
        ) : (
          materias.map(materia => (
            <article className="subject" key={materia.id}>
              <div>
                <h3>{materia.name}</h3>
                <p>
                  Professor: {materia.teacher || "Não informado"}
                </p>
              </div>
              <span>#{materia.id}</span>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default App;
