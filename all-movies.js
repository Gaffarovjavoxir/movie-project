const allMoviesContainer = document.getElementById("allMovies");
const noAllResults = document.getElementById("noAllResults");

if (allMoviesContainer) {
    movies.forEach(movie => {
        const imdbText = movie.imdb ? `⭐ IMDb ${movie.imdb}` : "🔜 Coming Soon";
        const buttonHtml = movie.trailer
            ? `<a href="movie.html?id=${movie.id}" class="movie-btn">Watch Trailer</a>`
            : `<button class="movie-btn" disabled style="opacity:.5;cursor:not-allowed;">Coming Soon</button>`;

        allMoviesContainer.innerHTML += `
            <div class="movie-card">
                <img src="${movie.poster}" alt="${movie.title}">
                <h3>${movie.title}</h3>
                <p>${imdbText}</p>
                ${buttonHtml}
            </div>
        `;
    });
}
