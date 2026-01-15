import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import { moviesData } from './components/Data';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import MovieDetails from './components/MovieDetails';

function App() {
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem('myMovies');
    return savedMovies ? JSON.parse(savedMovies) : moviesData;
  });

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  useEffect(() => {
    localStorage.setItem('myMovies', JSON.stringify(movies));
  }, [movies]);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  const deleteMovie = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce film ?")) {
      setMovies(movies.filter(movie => movie.id !== id));
    }
  };

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
    movie.rate >= filterRating
  );

  return (
    <div className="App">
      <h1>CinéRabbi</h1>
      
      <Routes>
        {/* PAGE D'ACCUEIL*/}
        <Route path="/" element={
          <>
            <Filter 
              filterTitle={filterTitle} 
              setFilterTitle={setFilterTitle}
              filterRating={filterRating}
              setFilterRating={setFilterRating}
            />
            <AddMovie onAdd={handleAddMovie} />
            <MovieList movies={filteredMovies} onDelete={deleteMovie} />
          </>
        } />

        {/* PAGE DE DÉTAILS */}
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
