
 // Mobile navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the menu when someone clicks a link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// Dark and light theme

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "�";
}

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});


// Search and filter destinations

const searchInput = document.getElementById("search-input");
const provinceFilter = document.getElementById("province-filter");

const destinationCards = document.querySelectorAll(".destination-card");
const emptyMessage = document.getElementById("empty-message");

function filterDestinations() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedRegion = provinceFilter.value;

    let visibleCards = 0;

    destinationCards.forEach(function(card) {
        const cardText = card.textContent.toLowerCase();
        const cardRegion = card.dataset.region;

        const matchesSearch = cardText.includes(searchValue);
        const matchesRegion = selectedRegion === "all" || cardRegion === selectedRegion;

        if (matchesSearch && matchesRegion) {
            card.style.display = "";
            visibleCards++;
        } else {
            card.style.display = "none";
        }
    });

    emptyMessage.hidden = visibleCards > 0;
}

searchInput.addEventListener("input", filterDestinations);
provinceFilter.addEventListener("change", filterDestinations);


// Favourite destinations

const favoriteButtons = document.querySelectorAll(".favorite-btn");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Show the places that were already saved
favoriteButtons.forEach(function(button) {
    const placeId = button.dataset.id;

    if (favorites.includes(placeId)) {
        button.classList.add("active");
        button.textContent = "♥";
    }
});

// Save or remove a place from favourites
favoriteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const placeId = button.dataset.id;

        if (favorites.includes(placeId)) {
            favorites = favorites.filter(function(id) {
                return id !== placeId;
            });

            button.classList.remove("active");
            button.textContent = "♡";
        } else {
            favorites.push(placeId);

            button.classList.add("active");
            button.textContent = "♥";
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
    });
});
