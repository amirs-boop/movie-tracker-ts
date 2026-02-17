import { IMovie } from './types';


interface MovieItemProps {
  movie: IMovie;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onLike: (id: number, delta: number) => void;
}

const MovieItem = ({ movie, onDelete, onToggle, onLike }: MovieItemProps) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', borderBottom: '1px solid #ccc' }}>
      {/*  ТЗ  */}
      <input 
        type="checkbox" 
        checked={movie.isWatched} 
        onChange={() => onToggle(movie.id)} 
      />
      
      <span style={{ 
        flex: 1, 
        textDecoration: movie.isWatched ? 'line-through' : 'none' 
      }}>
        {movie.title}
      </span>

      <div>
        <button onClick={() => onLike(movie.id, 1)}>+</button>
        <span style={{ margin: '0 5px' }}>{movie.likes}</span>
        <button onClick={() => onLike(movie.id, -1)}>-</button>
      </div>

      <button onClick={() => onDelete(movie.id)} style={{ color: 'red' }}>Удалить</button>
    </div>
  );
};

export default MovieItem;