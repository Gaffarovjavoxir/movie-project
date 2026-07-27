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
    const relatedSectionEl = document.getElementById("relatedSection");
    if (relatedSectionEl) relatedSectionEl.style.display = "none";
} else {
    document.title = movie.title + " - Free Movies";
    posterEl.src = movie.poster;
    posterEl.alt = movie.title;
    titleEl.textContent = movie.title;
    imdbEl.textContent = movie.imdb ? "⭐ IMDb " + movie.imdb : "🔜 Coming Soon";

    const metaDescEl = document.getElementById("metaDescription");
    const ogTitleEl = document.getElementById("ogTitle");
    const ogDescEl = document.getElementById("ogDescription");
    const ogImageEl = document.getElementById("ogImage");
    const description = `Watch the official trailer for ${movie.title}${movie.imdb ? " (IMDb " + movie.imdb + ")" : ""} on Free Movies.`;

    if (metaDescEl) metaDescEl.setAttribute("content", description);
    if (ogTitleEl) ogTitleEl.setAttribute("content", movie.title + " - Free Movies");
    if (ogDescEl) ogDescEl.setAttribute("content", description);
    if (ogImageEl) ogImageEl.setAttribute("content", movie.poster);

    const movieFavBtn = document.getElementById("movieFavBtn");
    if (movieFavBtn) {
        movieFavBtn.setAttribute("data-id", movie.id);
    }

    if (movie.trailer) {
        trailerFrameEl.src = `https://www.youtube.com/embed/${movie.trailer}`;
    } else {
        trailerFrameEl.closest(".movie-detail-trailer").innerHTML = "<p style='color:#888;'>Trailer not available yet.</p>";
    }

    const watchFullBtn = document.getElementById("watchFullBtn");
    if (watchFullBtn) {
        const query = encodeURIComponent(movie.title);
        watchFullBtn.href = `https://www.justwatch.com/us/search?q=${query}`;
        watchFullBtn.textContent = "🎬 Watch Full Movie";
        watchFullBtn.classList.remove("watch-full-btn-disabled");
        watchFullBtn.setAttribute("target", "_blank");
    }

    // Related Movies - shu janrdagi boshqa filmlar
    const relatedContainer = document.getElementById("relatedMovies");
    const relatedSection = document.getElementById("relatedSection");

    if (relatedContainer) {
        const related = movies
            .filter(m => m.genre === movie.genre && m.id !== movie.id)
            .slice(0, 3);

        if (related.length === 0) {
            relatedSection.style.display = "none";
        } else {
            related.forEach(m => {
                const imdbText = m.imdb ? `⭐ IMDb ${m.imdb}` : "🔜 Coming Soon";
                const buttonHtml = m.trailer
                    ? `<a href="movie.html?id=${m.id}" class="movie-btn">${t("watch_trailer")}</a>`
                    : `<button class="movie-btn" disabled style="opacity:.5;cursor:not-allowed;">${t("coming_soon")}</button>`;

                relatedContainer.innerHTML += `
                    <div class="movie-card">
                        <button class="fav-btn" data-id="${m.id}">♡</button>
                        <img src="${m.poster}" alt="${m.title}" loading="lazy">
                        <h3>${m.title}</h3>
                        <p>${imdbText}</p>
                        ${buttonHtml}
                    </div>
                `;
            });
        }
    }
}
