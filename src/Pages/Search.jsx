import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "../Api/movieApi";
import MovieCard from "../Components/MovieCard";
import Pagination from "../Components/Pagination";
import "./Search.css";

export default function Search() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1); 
  const [params] = useSearchParams();
  const query = params.get("query");

  useEffect(() => 
    {
    if (query) searchMovies(query, page).then((res) => setMovies(res.data.results));
    }, [query, page]);

  return (
    <div>
      <h2 className="page-title">Search Results for "{query}"</h2>
      <div className="movies-container">
        {movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
      <Pagination currentPage={page} onPageChange={setPage} />
    </div>
  );
}
