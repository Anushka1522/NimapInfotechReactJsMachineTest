import { useEffect, useState } from "react";
import { fetchMovies } from "../Api/movieApi";
import MovieCard from "../Components/MovieCard";
import Pagination from "../Components/Pagination";
import "./Upcoming.css";

export default function Upcoming() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchMovies("upcoming", page).then((res) => setMovies(res.data.results));
  }, [page]);

  return (
    <div>
      <h2 className="page-title">Upcoming Movies</h2>
      <div className="movies-container">
        {movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
      <Pagination currentPage={page} onPageChange={setPage} />
    </div>
  );
}
