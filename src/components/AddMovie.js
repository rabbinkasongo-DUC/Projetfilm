import React, { useState } from 'react';

const AddMovie = ({ onAdd }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterUrl: "", 
    rate: 1 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.posterUrl) {
      onAdd({ ...newMovie, rate: Number(newMovie.rate) });
      setNewMovie({ title: "", description: "", posterUrl: "", rate: 1 });
    }
  };

  return (
    <div className="add-movie-form">
      <h3>Ajouter au catalogue</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <input 
          placeholder="Titre" 
          value={newMovie.title} 
          onChange={e => setNewMovie({...newMovie, title: e.target.value})} 
          required 
        />
        <input 
          placeholder="URL de l'image" 
          value={newMovie.posterUrl} 
          onChange={e => setNewMovie({...newMovie, posterUrl: e.target.value})} 
          required 
        />
        <input 
          type="number" min="1" max="5" 
          value={newMovie.rate} 
          onChange={e => setNewMovie({...newMovie, rate: e.target.value})} 
        />
        <button type="submit">Enregistrer</button>
      </form>
    </div>
  );
};

export default AddMovie;
