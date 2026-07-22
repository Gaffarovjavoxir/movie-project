const discoverContainer = document.getElementById("discoverMovies");
const loadMoreBtn = document.getElementById("discoverLoadMore");
const tabs = document.querySelectorAll(".discover-tab");
const tmdbWarning = document.getElementById("tmdbApiWarning");
const tmdbSearchInput = document.getElementById("tmdbSearchInput");
const tmdbSearchIcon = document.getElementById("tmdbSearchIcon");
 
let currentCategory = "popular";
let currentQuery = "";
let currentPage = 1;
 
function keyMissing() {
    return !TMDB_API_KEY || TMDB_API_KEY === "SIZNING_API_KALITINGIZ_BU_YERGA";
}
 
function buildUrl(page) {
    const base = "https://api.themoviedb.org/3";
 
    if (currentQuery) {
        return `${base}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(currentQuery)}&page=${page}`;
    }
 
    if (currentCategory === "animation") {
        return `${base}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=16&sort_by=popularity.desc&page=${page}`;
    }
 
    return `${base}/movie/${currentCategory}?api_key=${TMDB_API_KEY}&page=${page}`;
}
 
function movieCardHtml(movie) {
    const poster = movie.poster_path
        ? TMDB_IMG_BASE + movie.poster_path
        : "https://via.placeholder.com/500x750/141414/ffb400?text=No+Poster";
    const rating = movie.vote_average ? `⭐ ${movie.vote_average.toFixed(1)}` : "🔜 No rating yet";
    const title = movie.title || movie.name || "Untitled";
 
    return `
        <div class="movie-card">
            <img src="${poster}" alt="${title}" loading="lazy">
            <h3>${title}</h3>
            <p>${rating}</p>
            <button class="movie-btn" data-tmdb-id="${movie.id}">Watch Trailer</button>
        </div>
    `;
}
 
async function fetchAndRender(page, append) {
    if (keyMissing()) {
        tmdbWarning.style.display = "block";
        loadMoreBtn.style.display = "none";
        return;
    }
 
    tmdbWarning.style.display = "none";
 
    try {
        const res = await fetch(buildUrl(page));
        const data = await res.json();
 
        if (!append) discoverContainer.innerHTML = "";
 
        if (!data.results || data.results.length === 0) {
            if (!append) discoverContainer.innerHTML = "<p class='no-results' style='display:block;'>No movies found 🎬</p>";
            loadMoreBtn.style.display = "none";
            return;
        }
 
        data.results.forEach(movie => {
            discoverContainer.innerHTML += movieCardHtml(movie);
        });
 
        attachTrailerHandlers();
 
        loadMoreBtn.style.display = (data.page < data.total_pages) ? "inline-block" : "none";
    } catch (err) {
        discoverContainer.innerHTML = "<p class='no-results' style='display:block;'>Failed to load movies. Check your internet or API key.</p>";
        console.error(err);
    }
}
 
function attachTrailerHandlers() {
    discoverContainer.querySelectorAll(".movie-btn[data-tmdb-id]").forEach(btn => {
        if (btn.dataset.bound) return;
        btn.dataset.bound = "true";
 
        btn.addEventListener("click", async () => {
            const tmdbId = btn.getAttribute("data-tmdb-id");
            btn.textContent = "Loading...";
 
            try {
                const res = await fetch(`https://api.themoviedb.org/3/movie/${tmdbId}/videos?api_key=${TMDB_API_KEY}`);
                const data = await res.json();
                const trailer = (data.results || []).find(v => v.type === "Trailer" && v.site === "YouTube")
                    || (data.results || []).find(v => v.site === "YouTube");
 
                if (trailer) {
                    document.getElementById("trailerFrame").src = `https://www.youtube.com/embed/${trailer.key}?autoplay=1`;
                    document.getElementById("trailerModal").classList.add("active");
                } else {
                    alert("Trailer not available for this movie.");
                }
            } catch (err) {
                alert("Failed to load trailer.");
            }
 
            btn.textContent = "Watch Trailer";
        });
    });
}
 
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentCategory = tab.getAttribute("data-category");
        currentQuery = "";
        if (tmdbSearchInput) tmdbSearchInput.value = "";
        currentPage = 1;
        fetchAndRender(currentPage, false);
    });
});
 
if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
        currentPage++;
        fetchAndRender(currentPage, true);
    });
}
 
if (tmdbSearchIcon && tmdbSearchInput) {
    tmdbSearchIcon.addEventListener("click", () => {
        tmdbSearchInput.classList.toggle("active");
        if (tmdbSearchInput.classList.contains("active")) tmdbSearchInput.focus();
    });
 
    let debounceTimer;
    tmdbSearchInput.addEventListener("input", () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            currentQuery = tmdbSearchInput.value.trim();
            currentPage = 1;
            fetchAndRender(currentPage, false);
        }, 500);
    });
}
 
fetchAndRender(currentPage, false);
 
