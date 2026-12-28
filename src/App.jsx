import { useCallback, useMemo, useState } from "react";

import { useAppContext } from "./context/AppContext";

import movies from "./data/movies";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  // Access context data
  const {
    user,
    login,
    signup,
    logout,
    watchlist,
    addToList,
    removeFromList
  } = useAppContext();

  // Page state
  const [page, setPage] = useState("home");

  // Authentication page state
  const [authPage, setAuthPage] = useState("login");

  // Search state
  const [search, setSearch] = useState("");

  // Genre filter state
  const [genre, setGenre] = useState("All");

  // Selected movie state
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Login handler
  const handleLogin = useCallback((email, password) => {
    return login(email, password);
  }, [login]);

  // Signup handler
  const handleSignup = useCallback((name, email, password) => {
    return signup(name, email, password);
  }, [signup]);

  // Logout handler
  const handleLogout = useCallback(() => {
    logout();
    setPage("home");
    setSearch("");
    setGenre("All");
    setSelectedMovie(null);
  }, [logout]);

  // Movie details handler
  const handleViewDetails = useCallback((movie) => {
    setSelectedMovie(movie);
  }, []);

  // Close movie details handler
  const handleCloseDetails = useCallback(() => {
    setSelectedMovie(null);
  }, []);

  // Filter movies using useMemo
  const filteredMovies = useMemo(() => {

    let result = movies;

    // Filter by page
    if (page === "movies") {
      result = result.filter(
        movie => movie.category === "Movie"
      );
    }
    else if (page === "series") {
      result = result.filter(
        movie => movie.category === "Series"
      );
    }
    else if (page === "mylist") {
      result = result.filter(
        movie => watchlist.includes(movie.id)
      );
    }

    // Filter by genre
    if (genre !== "All") {
      result = result.filter(
        movie => movie.genre === genre
      );
    }

    // Search movies
    if (search.trim() !== "") {
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;

  }, [page, genre, search, watchlist]);

  // Login and Signup pages
  if (!user) {

    if (authPage === "signup") {
      return (
        <Signup
          onSignup={handleSignup}
          goToLogin={() => setAuthPage("login")}
        />
      );
    }

    return (
      <Login
        onLogin={handleLogin}
        goToSignup={() => setAuthPage("signup")}
      />
    );
  }

  // Main Website
  return (
    <div className="app">

      {/* Navigation Bar */}
      <Navbar
        user={user}
        page={page}
        setPage={setPage}
        search={search}
        setSearch={setSearch}
        logout={handleLogout}
      />

      {/* Hero Section */}
      {page === "home" && (
        <section className="hero">

          <h1>Welcome to Netflix</h1>

          <h2>Unlimited Movies and Web Series</h2>

          <p>
            Discover your next favourite movie
            and enjoy exciting stories.
          </p>

          <button onClick={() => setPage("movies")}>
            Explore Movies
          </button>

        </section>
      )}

      {/* Main Content */}
      <main className="main-content">

        <div className="content-heading">

          <h1>
            {page === "home" && "Popular on Netflix"}
            {page === "movies" && "Movies"}
            {page === "series" && "Web Series"}
            {page === "mylist" && "My List"}
          </h1>

          {/* Genre Filter */}
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="All">All Genre</option>
            <option value="Action">Action</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Adventure">Adventure</option>
          </select>

        </div>

        {/* Movie Cards */}
        <div className="movie-container">

          {filteredMovies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              watchlist={watchlist}
              addToList={addToList}
              removeFromList={removeFromList}
              onViewDetails={handleViewDetails}
            />
          ))}

        </div>

        {/* No Movie Found */}
        {filteredMovies.length === 0 && (
          <h2 className="no-result">
            No Movies Found
          </h2>
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Movie Details Popup */}
      <MovieDetails
        movie={selectedMovie}
        closeDetails={handleCloseDetails}
      />

    </div>
  );
}

export default App;
