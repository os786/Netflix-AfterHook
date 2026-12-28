function MovieDetails({movie, closeDetails}){
    //do not display if no movie is selected
    if(!movie){
        return null;
    }
    return(
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={closeDetails}>X</button>
                <img src={movie.poster} alt={movie.title}/>
                <h2>{movie.title}</h2>
                <p>Year:{movie.year}</p>
                <p>Category:{movie.category}</p>
                <p>Genre:{movie.genre}</p>
                <p>Rating:{movie.rating}</p>
                <p>Duration:{movie.duration}</p>
                <p>{movie.description}</p>
                <button onClick={closeDetails}>Close</button>
            </div>
        </div>
    );
}
export default MovieDetails;