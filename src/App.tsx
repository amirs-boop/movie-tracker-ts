return (
  <div style={{ 
    maxWidth: '500px', 
    margin: '40px auto', 
    padding: '20px', 
    backgroundColor: '#f9f9f9', 
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  }}>
    <h1 style={{ textAlign: 'center', color: '#333' }}>🎬 Movie Tracker</h1>
    
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input 
        value={inputValue} 
        onChange={handleChange} 
        placeholder="Название фильма..." 
        style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
      <button 
        onClick={addMovie}
        style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
      >
        Добавить
      </button>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {movies.map(movie => (
        <MovieItem 
          key={movie.id} 
          movie={movie} 
          onDelete={deleteMovie} 
          onToggle={toggleWatched}
          onLike={handleLike}
        />
      ))}
    </div>
  </div>
export default App;
);
