const favMoviesContainer = document.getElementById("favMovies");
const noFavResults = document.getElementById("noFavResults");
const notLoggedIn = document.getElementById("notLoggedIn");
const favLoginPrompt = document.getElementById("favLoginPrompt");

function renderFavorites() {
    const currentUser = localStorage.getItem("fm_currentUser");

    if (!currentUser) {
        favMoviesContainer.style.display = "none";
        noFavResults.style.display = "none";
        notLoggedIn.style.display = "block";
        return;
    }

    notLoggedIn.style.display = "none";
    favMoviesContainer.style.display = "flex";

    const favIds = getFavorites();
    const favMovies = movies.filter(m => favIds.includes(m.id));

    favMoviesContainer.innerHTML = "";

    if (favMovies.length === 0) {
        noFavResults.style.display = "block";
        return;
    }

    noFavResults.style.display = "none";

    favMovies.forEach(movie => {
        const imdbText = movie.imdb ? `⭐ IMDb ${movie.imdb}` : "🔜 Coming Soon";
        const buttonHtml = movie.trailer
            ? `<a href="movie.html?id=${movie.id}" class="movie-btn">${t("watch_trailer")}</a>`
            : `<button class="movie-btn" disabled style="opacity:.5;cursor:not-allowed;">${t("coming_soon")}</button>`;

        favMoviesContainer.innerHTML += `
            <div class="movie-card">
                <button class="fav-btn" data-id="${movie.id}">♡</button>
                <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                <h3>${movie.title}</h3>
                <p>${imdbText}</p>
                ${buttonHtml}
            </div>
        `;
    });

    initFavButtons();

    // Ro'yxatdan olib tashlaganda sahifani darhol yangilash
    favMoviesContainer.querySelectorAll(".fav-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            setTimeout(renderFavorites, 50);
        });
    });
}

if (favMoviesContainer) {
    renderFavorites();
}

if (favLoginPrompt) {
    favLoginPrompt.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("authModal").classList.add("active");
    });
}
