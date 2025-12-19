import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/data')
      .then(res => setMovies(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Movie List</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {movies.map(movie => (
          <div key={movie.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <img src={movie.image} alt={movie.title} style={{ width: '200px' }} />
            <h3>{movie.title} ({movie.year})</h3>
            <p>{movie.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
