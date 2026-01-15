import React from 'react';

const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="movie-card">
      <button className="delete-btn" onClick={() => onDelete(movie.id)}>
        ×
      </button>

      <img src={movie.posterUrl} alt={movie.title} />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        
        <div className="rating">
          {"★".repeat(movie.rate)}{"☆".repeat(5 - movie.rate)}
        </div>
      </div>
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
