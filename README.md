# 🎬 Free Movies

A modern, responsive movie discovery website built with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools. Browse curated movies, explore genres, watch trailers, save favorites, and discover thousands of real movies via **The Movie Database (TMDb) API**.

**Live demo:** [free-movie-sable-iota.vercel.app](https://free-movie-sable-iota.vercel.app)

---

## ✨ Features

- 🔍 **Live search** across all movie listings
- 📱 **Fully responsive** — mobile-first design with a collapsible burger menu
- 🎭 **Genre browsing** — Action, Adventure, Sci-Fi, Crime, Drama, Thriller, Cartoon
- 🎞️ **Individual movie pages** — poster, IMDb rating, embedded trailer, related movies
- ❤️ **Favorites / Watchlist** — save movies to a personal list (per logged-in user)
- 👤 **Login & Register** — client-side authentication demo (localStorage-based)
- 🌍 **Discover page** — powered by the [TMDb API](https://www.themoviedb.org/documentation/api), browse Popular, Top Rated, Now Playing, Upcoming, and Animated movies with live search and pagination
- 🌙 **Dark / Light mode** toggle with saved preference
- ↕️ **Sorting & pagination** on the full movie catalog (Load More)
- 🖼️ **Lazy-loaded images** for faster page loads
- 🧭 **SEO-ready** — meta tags, Open Graph tags, `sitemap.xml`, `robots.txt`
- 🚫 **Custom 404 page**

## 🛠️ Tech Stack

- HTML5 / CSS3 (custom properties for theming, no CSS framework)
- Vanilla JavaScript (ES6+, no frameworks or libraries)
- [TMDb API](https://www.themoviedb.org/documentation/api) for live movie data
- Deployed on [Vercel](https://vercel.com)

## 📁 Project Structure

```
├── index.html          # Homepage
├── movies.html         # Full curated movie catalog (sort + load more)
├── genre.html          # Genre-filtered movie listing
├── movie.html          # Individual movie detail page
├── discover.html       # TMDb-powered movie discovery
├── favorites.html      # User's saved movies (My List)
├── 404.html            # Custom not-found page
│
├── style.css           # All styling (CSS variables for dark/light mode)
│
├── movies.js            # Local curated movie database
├── script.js             # Search, burger menu, auth, favorites, theme toggle
├── genre.js               # Genre page logic
├── all-movies.js          # Movies page logic (sort + pagination)
├── movie.js                # Movie detail page logic
├── favorites.js             # Favorites page logic
├── discover.js               # TMDb API integration
├── tmdb-config.js             # TMDb API key configuration
│
├── robots.txt
├── sitemap.xml
├── favicon.svg
└── imgs/                # Local movie posters
```

## 🚀 Getting Started

1. Clone the repository
2. Get a free API key from [TMDb](https://www.themoviedb.org/settings/api)
3. Add your key to `tmdb-config.js`:
   ```js
   const TMDB_API_KEY = "your_api_key_here";
   ```
4. Open `index.html` in a browser, or deploy the folder as a static site (e.g. on Vercel/Netlify)

No build step, no dependencies, no `npm install` required.

## ⚠️ Notes

- Authentication is a **client-side demo only** (stored in `localStorage`) — not suitable for production without a real backend.
- "Watch Full Movie" links point to [JustWatch](https://www.justwatch.com) to help users find legal streaming sources, in respect of copyright.

## 👤 Author

Designed and built by **Javohir**.
