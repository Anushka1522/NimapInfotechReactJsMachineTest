import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?query=${query}`);
  };

  return (
    <nav className="navbar">
      <h2 onClick={() => navigate("/")}>MovieDb</h2>
      <div className="navbar-buttons">
        <button onClick={() => navigate("/")}>Popular</button>
        <button onClick={() => navigate("/top-rated")}>Top Rated</button>
        <button onClick={() => navigate("/upcoming")}>Upcoming</button>
      </div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  );
}
