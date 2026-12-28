
import { memo } from "react";

function MovieCard({
    movie,
    watchlist,
    addToList,
    removeFromList,
    onViewDetails
}) {

    const isAdded = watchlist.includes(movie.id);

    return (
        <div className="movie-card">

            <img
                src={movie.poster}
                alt={movie.title}
                loading="lazy"
                onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                        "https://placehold.co/300x450/222222/ffffff?text=Poster+Not+Available";
                }}
            />

            <div className="movie-info">

                <h3>{movie.title}</h3>

                <p>{movie.year} | {movie.genre}</p>

                <p>{movie.category} | {movie.rating}</p>

                <button onClick={() => onViewDetails(movie)}>
                    View Details
                </button>

                <button
                    className="list-btn"
                    onClick={() => {
                        if (isAdded) {
                            removeFromList(movie.id);
                        } else {
                            addToList(movie.id);
                        }
                    }}
                >
                    {isAdded
                        ? "Remove from My List"
                        : "Add to My List"}
                </button>

            </div>
        </div>
    );
}

export default memo(MovieCard);
