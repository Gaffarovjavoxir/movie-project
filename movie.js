const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

const movie = movies.find(m => m.id === movieId);

const posterEl = document.getElementById("moviePoster");
const titleEl = document.getElementById("movieTitle");
const imdbEl = document.getElementById("movieImdb");
const trailerFrameEl = document.getElementById("movieTrailerFrame");
const notFoundEl = document.getElementById("movieNotFound");
const detailEl = document.getElementById("movieDetail");

if (!movie) {
    detailEl.style.display = "none";
    notFoundEl.style.display = "block";
} else {
    document.title = movie.title + " - Free Movies";
    posterEl.src = movie.poster;
    posterEl.alt = movie.title;
    titleEl.textContent = movie.title;
    imdbEl.textContent = movie.imdb ? "⭐ IMDb " + movie.imdb : "🔜 Coming Soon";

    if (movie.trailer) {
        trailerFrameEl.src = `https://www.youtube.com/embed/${movie.trailer}`;
    } else {
        trailerFrameEl.closest(".movie-detail-trailer").innerHTML = "<p style='color:#888;'>Trailer not available yet.</p>";
    }
}
