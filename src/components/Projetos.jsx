function Projetos() {
  const projetos = [
    {
      nome: "Portfólio HTML, CSS e JavaScript",
      descricao: "Meu primeiro portfólio utilizando tecnologias básicas da web.",
      link: "https://github.com/anataliagon/portfolio.git"
    },
    {
      nome: "Portfólio em React",
      descricao: "Versão do portfólio desenvolvida com React.",
      link: "https://github.com/anataliagon/portfolio-react.git"
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>

      <div id="lista-projetos">
        {projetos.map((projeto, index) => (
          <div className="projeto" key={index}>
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank">
              Ver projeto no GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;