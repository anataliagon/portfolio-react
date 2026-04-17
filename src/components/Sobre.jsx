import foto from "../assets/foto.jpeg";

function Sobre() {
  return (
    <section id="sobre">
      <h2>Sobre mim</h2>
      <img src={foto} alt="Foto de Anatália" className="foto-perfil" />
      <p>
        Sou estudante de desenvolvimento e estou aprendendo HTML, CSS,
        JavaScript e React. Busco criar projetos modernos e funcionais.
      </p>
    </section>
  );
}

export default Sobre;