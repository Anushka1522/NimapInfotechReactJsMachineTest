import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieDetail, fetchMovieCredits, IMAGE_BASE } from "../Api/movieApi";
import "./MovieDetail.css";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    fetchMovieDetail(id).then((res) => setMovie(res.data));
    fetchMovieCredits(id).then((res) => setCast(res.data.cast));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="movie-detail">
      <div className="movie-header">
        <img
          className="movie-poster"
          src={movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : "/no-image.jpg"}
          alt={movie.title}
        />
        <div className="movie-info">
          <h2>{movie.title}</h2>
          <p className="rating">Rating: <span>{movie.vote_average}</span></p>
          <p>{movie.runtime} min</p>
          <p>{movie.genres?.map((g) => g.name).join(", ")}</p>
          <p>Release Date: {new Date(movie.release_date).toDateString()}</p>
          <h3>Overview</h3>
          <p>{movie.overview}</p>
        </div>
      </div>

      <h3>Cast</h3>
      <div className="cast-list">
        {cast.slice(0, 10).map((actor) => (
          <div key={actor.cast_id} className="cast-card">
            <img
              src={actor.profile_path ? `${IMAGE_BASE}${actor.profile_path}` : "/no-image.jpg"}
              alt={actor.name}
            />
            <p>{actor.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
