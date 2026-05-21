function LivroFilter({
  generoFiltro,
  setGeneroFiltro
}) {
  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h2
        className="card-title"
        style={{ marginBottom: '1rem' }}
      >
        Filtrar por gênero
      </h2>

      <input
        type="text"
        value={generoFiltro}
        onChange={(e) => setGeneroFiltro(e.target.value)}
        placeholder="Ex: Terror"
      />
    </div>
  );
}

export default LivroFilter;