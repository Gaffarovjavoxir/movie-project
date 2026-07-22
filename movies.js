// Barcha filmlar shu yerda saqlanadi.
// Yangi film qo'shish uchun shu massivga yangi obyekt qo'shing.
// genre qiymatlari: action, adventure, scifi, crime, drama, thriller

const movies = [
    { id: "interstellar", title: "Interstellar", imdb: 8.7, genre: "scifi", poster: "imgs/interstellar.jpg", trailer: "zSWdZVtXT7E" },
    { id: "johnwick4", title: "John Wick 4", imdb: 7.7, genre: "action", poster: "imgs/johnwick4.jpg", trailer: "Zg3NGkwzGgw" },
    { id: "dune2", title: "Dune: Part Two", imdb: 8.5, genre: "scifi", poster: "imgs/dune2.jpg", trailer: "Way9Dexny3w" },
    { id: "inception", title: "Inception", imdb: 8.8, genre: "scifi", poster: "imgs/inception.jpg", trailer: "YoHD9XEInc0" },
    { id: "oppenheimer", title: "Oppenheimer", imdb: 8.3, genre: "drama", poster: "imgs/oppenheimer.jpg", trailer: "uYPbbksJxIg" },
    { id: "batman", title: "The Batman", imdb: 7.8, genre: "action", poster: "imgs/batman.jpg", trailer: "mqqft2x_Aa4" },
    { id: "darkknight", title: "The Dark Knight", imdb: 9.0, genre: "action", poster: "imgs/darkknight.jpg", trailer: "EXeTwQWrcwY" },
    { id: "joker", title: "Joker", imdb: 8.4, genre: "drama", poster: "imgs/joker.jpg", trailer: "zAGVQLHvwOY" },
    { id: "endgame", title: "Avengers: Endgame", imdb: 8.4, genre: "action", poster: "imgs/endgame.jpg", trailer: "TcMBFSGVi1c" },

    // Adventure
    { id: "jumanji", title: "Jumanji: Welcome to the Jungle", imdb: 6.9, genre: "adventure", poster: "imgs/jumanji.jpg", trailer: "2QKg5SZ_35I" },
    { id: "pirates5", title: "Pirates of the Caribbean: Dead Men Tell No Tales", imdb: 6.5, genre: "adventure", poster: "imgs/pirates5.jpg", trailer: "Hgeu5rhoxxY" },
    { id: "jackgiant", title: "Jack the Giant Slayer", imdb: 6.3, genre: "adventure", poster: "imgs/jackgiant.jpg", trailer: "UTfu1ZGN_7M" },

    // Crime
    { id: "knivesout", title: "Knives Out", imdb: 7.9, genre: "crime", poster: "imgs/knivesout.jpg", trailer: "qGqiHJTsRkQ" },
    { id: "zodiac", title: "Zodiac", imdb: 7.7, genre: "crime", poster: "imgs/zodiac.jpg", trailer: "ptcs9xdknqE" },
    { id: "sherlockholmes", title: "Sherlock Holmes", imdb: 7.6, genre: "crime", poster: "imgs/sherlockholmes.jpg", trailer: "fwppUFXoN5Y" },

    // Thriller
    { id: "sinners", title: "Sinners", imdb: 7.5, genre: "thriller", poster: "imgs/sinners.jpg", trailer: "2DsMQKSOVXg" },

    // Cartoon
    { id: "tangled", title: "Tangled", imdb: 7.7, genre: "cartoon", poster: "imgs/tangled.jpg", trailer: "CUvYeNKWvOs" },
    { id: "insideout", title: "Inside Out", imdb: 8.1, genre: "cartoon", poster: "imgs/insideout.jpg", trailer: "yRUAzGQ3nSY" },
    { id: "thenutjob", title: "The Nut Job", imdb: 5.6, genre: "cartoon", poster: "imgs/thenutjob.jpg", trailer: "y3OAO9K5OEQ" },
    { id: "toystory5", title: "Toy Story 5", imdb: 7.0, genre: "cartoon", poster: "imgs/toystory5.jpg", trailer: "pGJgpmGxn40" },
    { id: "lepetitprince", title: "The Little Prince", imdb: 7.6, genre: "cartoon", poster: "imgs/lepetitprince.jpg", trailer: "9gARHWfXE40" },
    { id: "ralphbreaksinternet", title: "Ralph Breaks the Internet", imdb: 7.0, genre: "cartoon", poster: "imgs/ralphbreaksinternet.jpg", trailer: "_BcYBFC6zfY" },
    { id: "coco", title: "Coco", imdb: 8.4, genre: "cartoon", poster: "imgs/coco.jpg", trailer: "xlnPHQ3TLX8" },
    { id: "incredibles", title: "The Incredibles", imdb: 8.0, genre: "cartoon", poster: "imgs/incredibles.jpg", trailer: "ixKqYNMqcnE" },
    { id: "thewildlife", title: "The Wild Life", imdb: 5.4, genre: "cartoon", poster: "imgs/thewildlife.jpg", trailer: "S5jV4tG1L5U" },
    { id: "pierrepigeonhawk", title: "Pierre the Pigeon-Hawk", imdb: null, genre: "cartoon", poster: "imgs/pierrepigeonhawk.jpg", trailer: null }
];
