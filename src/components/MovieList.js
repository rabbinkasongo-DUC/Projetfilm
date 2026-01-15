import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="movie-card">
      <button className="delete-btn" onClick={() => onDelete(movie.id)}>×</button>
      
      <Link style={{ textDecoration: 'none', color: 'inherit' }} to={`/movie/${movie.id}`}>
        <img src={movie.posterUrl} alt={movie.title} />
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <div className="rating">{"★".repeat(movie.rate)}</div>
        </div>
      </Link>
    </div>
  );
};

const MovieList = ({ movies, onDelete }) => {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard 
          key={movie.id} 
          movie={movie} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default MovieList;
