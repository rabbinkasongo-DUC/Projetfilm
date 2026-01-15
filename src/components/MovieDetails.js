import { useParams, useNavigate } from 'react-router-dom';

const MovieDetails = ({ movies }) => {
  const { id } = useParams(); // Récupère l'ID de l'URL
  const navigate = useNavigate();
  
  // Trouver le film correspondant à l'ID
  const movie = movies.find(m => m.id === Number(id));

  if (!movie) return <h2>Film non trouvé</h2>;

  return (
    <div className="movie-details">
      <button onClick={() => navigate('/')}>Retour à l'accueil</button>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <div className="video-container">
        <iframe
          width="560" height="315"
          src={movie.trailer}
          title="YouTube video player"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default MovieDetails;
