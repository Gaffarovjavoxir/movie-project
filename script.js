const searchIcon = document.getElementById("searchIcon");
const searchInput = document.getElementById("searchInput");

if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", () => {
        searchInput.classList.toggle("active");
        if (searchInput.classList.contains("active")) {
            searchInput.focus();
        }
    });

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();

        document.querySelectorAll(".movie-container").forEach(container => {
            const cards = container.querySelectorAll(".movie-card");
            const noResults = container.querySelector(".no-results");
            let visibleCount = 0;

            cards.forEach(card => {
                const title = card.querySelector("h3").textContent.toLowerCase();
                const match = title.includes(query);
                card.style.display = match ? "block" : "none";
                if (match) visibleCount++;
            });

            if (noResults) {
                noResults.style.display = visibleCount === 0 ? "block" : "none";
            }
        });

        const trending = document.getElementById("trending");
        if (query.length > 0 && trending) {
            trending.scrollIntoView({ behavior: "smooth" });
        }
    });
}


const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

if (burger && navLinks) {
    burger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

const trailerModal = document.getElementById("trailerModal");
const trailerFrame = document.getElementById("trailerFrame");
const closeModal = document.getElementById("closeModal");

function openTrailerModal(videoId) {
    if (!trailerModal || !trailerFrame) return;
    trailerFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    trailerModal.classList.add("active");
}

function closeTrailerModal() {
    if (!trailerModal || !trailerFrame) return;
    trailerModal.classList.remove("active");
    trailerFrame.src = "";
}

document.querySelectorAll(".movie-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const videoId = btn.getAttribute("data-trailer");
        if (videoId) openTrailerModal(videoId);
    });
});

if (closeModal) {
    closeModal.addEventListener("click", closeTrailerModal);
}

if (trailerModal) {
    trailerModal.addEventListener("click", (e) => {
        if (e.target === trailerModal) closeTrailerModal();
    });
}


const loginBtn = document.getElementById("loginBtn");
const authModal = document.getElementById("authModal");
const closeAuthModal = document.getElementById("closeAuthModal");
const authTabs = document.querySelectorAll(".auth-tab");
const authForms = document.querySelectorAll(".auth-form");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");

function updateLoginButton() {
    if (!loginBtn) return;
    const currentUser = localStorage.getItem("fm_currentUser");
    if (currentUser) {
        loginBtn.textContent = currentUser;
    } else {
        loginBtn.textContent = "Login";
    }
}

if (loginBtn) {
    updateLoginButton();

    loginBtn.addEventListener("click", () => {
        const currentUser = localStorage.getItem("fm_currentUser");
        if (currentUser) {

            if (confirm("Akkountdan chiqmoqchimisiz?")) {
                localStorage.removeItem("fm_currentUser");
                updateLoginButton();
            }
        } else if (authModal) {
            authModal.classList.add("active");
        }
    });
}

if (closeAuthModal && authModal) {
    closeAuthModal.addEventListener("click", () => {
        authModal.classList.remove("active");
    });

    authModal.addEventListener("click", (e) => {
        if (e.target === authModal) authModal.classList.remove("active");
    });
}

authTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        authTabs.forEach(t => t.classList.remove("active"));
        authForms.forEach(f => f.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.getAttribute("data-tab") + "Form").classList.add("active");
    });
});

if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputs = registerForm.querySelectorAll("input");
        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim().toLowerCase();
        const password = inputs[2].value;

        const users = JSON.parse(localStorage.getItem("fm_users") || "{}");

        if (users[email]) {
            registerError.textContent = "Bu email allaqachon ro'yxatdan o'tgan.";
            return;
        }

        users[email] = { name, password };
        localStorage.setItem("fm_users", JSON.stringify(users));
        localStorage.setItem("fm_currentUser", name);

        registerError.textContent = "";
        registerForm.reset();
        authModal.classList.remove("active");
        updateLoginButton();
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const inputs = loginForm.querySelectorAll("input");
        const email = inputs[0].value.trim().toLowerCase();
        const password = inputs[1].value;

        const users = JSON.parse(localStorage.getItem("fm_users") || "{}");
        const user = users[email];

        if (!user || user.password !== password) {
            loginError.textContent = "Email yoki parol noto'g'ri.";
            return;
        }

        localStorage.setItem("fm_currentUser", user.name);
        loginError.textContent = "";
        loginForm.reset();
        authModal.classList.remove("active");
        updateLoginButton();
    });
}