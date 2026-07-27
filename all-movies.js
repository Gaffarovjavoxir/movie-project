const allMoviesContainer = document.getElementById("allMovies");
const sortSelect = document.getElementById("sortSelect");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const BATCH_SIZE = 8;
let currentList = [...movies];
let shownCount = 0;

function renderBatch() {
    const nextBatch = currentList.slice(shownCount, shownCount + BATCH_SIZE);

    nextBatch.forEach(movie => {
        const imdbText = movie.imdb ? `⭐ IMDb ${movie.imdb}` : "🔜 Coming Soon";
        const buttonHtml = movie.trailer
            ? `<a href="movie.html?id=${movie.id}" class="movie-btn">${t("watch_trailer")}</a>`
            : `<button class="movie-btn" disabled style="opacity:.5;cursor:not-allowed;">${t("coming_soon")}</button>`;

        allMoviesContainer.innerHTML += `
            <div class="movie-card">
                <button class="fav-btn" data-id="${movie.id}">♡</button>
                <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                <h3>${movie.title}</h3>
                <p>${imdbText}</p>
                ${buttonHtml}
            </div>
        `;
    });

    shownCount += nextBatch.length;

    if (typeof initFavButtons === "function") initFavButtons();

    if (shownCount >= currentList.length) {
        loadMoreBtn.style.display = "none";
    } else {
        loadMoreBtn.style.display = "inline-block";
    }
}

function resetAndRender(list) {
    currentList = list;
    shownCount = 0;
    allMoviesContainer.innerHTML = "";
    renderBatch();
}

function getSortedMovies(sortType) {
    const list = [...movies];

    switch (sortType) {
        case "imdb-desc":
            return list.sort((a, b) => (b.imdb || 0) - (a.imdb || 0));
        case "imdb-asc":
            return list.sort((a, b) => (a.imdb || 0) - (b.imdb || 0));
        case "name-asc":
            return list.sort((a, b) => a.title.localeCompare(b.title));
        case "name-desc":
            return list.sort((a, b) => b.title.localeCompare(a.title));
        default:
            return list;
    }
}

if (allMoviesContainer) {
    renderBatch();

    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            resetAndRender(getSortedMovies(sortSelect.value));
        });
    }

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", renderBatch);
    }
}
