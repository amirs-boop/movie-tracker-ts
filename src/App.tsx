
<div style={{ marginTop: '20px' }}>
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