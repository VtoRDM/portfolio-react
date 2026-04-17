function Projects() {
  // Este é o array de objetos que o seu professor pediu
  const meusProjetos = [
    {
      id: 1,
      titulo: 'Projeto MVP',
      descricao: 'A primeira versão do meu portfólio feita com HTML e CSS puros.',
      link: 'https://github.com/VtoRDM/VtoRDM.github.io'
    },
    {
      id: 2,
      titulo: 'Portfólio em React',
      descricao: 'Meu portfólio atualizado e componentizado utilizando a biblioteca React.',
      link: '#' 
    }
  ];

  return (
    <section style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#1a365d' }}>Meus Projetos</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {/* Aqui o React percorre o array acima e cria os blocos de projeto automaticamente */}
        {meusProjetos.map((projeto) => (
          <div key={projeto.id} style={{ border: '1px solid #e2e8f0', padding: '15px', borderRadius: '8px' }}>
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noreferrer" style={{ color: '#00d26a', textDecoration: 'none', fontWeight: 'bold' }}>
              Ver projeto
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;