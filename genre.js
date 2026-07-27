const params = new URLSearchParams(window.location.search);
const genre = params.get("genre");

const genreTitle = document.getElementById("genreTitle");
const genreMovies = document.getElementById("genreMovies");
const noGenreResults = document.getElementById("noGenreResults");

const genreNames = {
    action: "🎬 Action Movies",
    adventure: "🧭 Adventure Movies",
    scifi: "🚀 Sci-Fi Movies",
    crime: "🕵️ Crime Movies",
    drama: "🎭 Drama Movies",
    thriller: "🔪 Thriller Movies",
    cartoon: "🧸 Cartoon Movies"
};

genreTitle.textContent = genreNames[genre] || "Genre";
document.title = (genreNames[genre] || "Genre") + " - Free Movies";

const filtered = movies.filter(m => m.genre === genre);

if (filtered.length === 0) {
    noGenreResults.style.display = "block";
} else {
    filtered.forEach(movie => {
        const imdbText = movie.imdb ? `⭐ IMDb ${movie.imdb}` : "🔜 Coming Soon";
        const buttonHtml = movie.trailer
            ? `<a href="movie.html?id=${movie.id}" class="movie-btn">${t("watch_trailer")}</a>`
            : `<button class="movie-btn" disabled style="opacity:.5;cursor:not-allowed;">${t("coming_soon")}</button>`;

        genreMovies.innerHTML += `
            <div class="movie-card">
                <button class="fav-btn" data-id="${movie.id}">♡</button>
                <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                <h3>${movie.title}</h3>
                <p>${imdbText}</p>
                ${buttonHtml}
            </div>
        `;
    });
}
