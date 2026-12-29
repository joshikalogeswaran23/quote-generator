
const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "courage"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela",
        category: "resilience"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan",
        category: "courage"
    },
    {
        text: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh",
        category: "growth"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain",
        category: "focus"
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt",
        category: "focus"
    },
    {
        text: "Success is the sum of small efforts repeated day in and day out.",
        author: "Robert Collier",
        category: "growth"
    },
    {
        text: "Stay hungry, stay foolish.",
        author: "Steve Jobs",
        category: "growth"
    },
    {
        text: "Your limitation is only your imagination.",
        author: "Unknown",
        category: "courage"
    },
    {
        text: "Every moment is a fresh beginning.",
        author: "T.S. Eliot",
        category: "resilience"
    }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const quoteCategoryElement = document.getElementById("quoteCategory");

const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const favoriteBtn = document.getElementById("favoriteBtn");
const categoryFilter = document.getElementById("categoryFilter");

const favoriteList = document.getElementById("favoriteList");

let currentQuote = null;
let favorites = [];

try {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    favorites = Array.isArray(savedFavorites) ? savedFavorites : [];
} catch (error) {
    console.error("Could not load saved favorites.", error);
}

function generateQuote() {
    const selectedCategory = categoryFilter.value;
    const matchingQuotes = selectedCategory === "all"
        ? quotes
        : quotes.filter(quote => quote.category === selectedCategory);
    const availableQuotes = matchingQuotes.length > 1
        ? matchingQuotes.filter(quote => quote !== currentQuote)
        : matchingQuotes;
    const randomIndex = Math.floor(Math.random() * availableQuotes.length);

    currentQuote = availableQuotes[randomIndex];

    quoteElement.textContent = currentQuote.text;
    authorElement.textContent = "— " + currentQuote.author;
    quoteCategoryElement.textContent =
        currentQuote.category.charAt(0).toUpperCase() +
        currentQuote.category.slice(1);

    updateFavoriteButton();
}

function saveFavorites() {
    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );
}

function updateFavoriteButton() {
    const exists = favorites.some(item =>
        item.text === currentQuote.text &&
        item.author === currentQuote.author
    );

    favoriteBtn.textContent = exists
        ? "♥ Saved"
        : "♡ Favourite";
}

function addFavorite() {
    if (!currentQuote) return;

    const exists = favorites.some(item =>
        item.text === currentQuote.text &&
        item.author === currentQuote.author
    );

    if (exists) {
        favorites = favorites.filter(item =>
            !(item.text === currentQuote.text &&
              item.author === currentQuote.author)
        );
    } else {
        favorites.push(currentQuote);
    }

    saveFavorites();
    renderFavorites();
    updateFavoriteButton();
}

function renderFavorites() {
    favoriteList.innerHTML = "";

    if (favorites.length === 0) {
        favoriteList.textContent = "No favourite quotes yet.";
        return;
    }

    favorites.forEach((item, index) => {
        const li = document.createElement("li");

        const text = document.createElement("p");
        text.textContent =
            `"${item.text}" — ${item.author}`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove-btn";

        removeBtn.addEventListener("click", () => {
            favorites.splice(index, 1);
            saveFavorites();
            renderFavorites();
            updateFavoriteButton();
        });

        li.append(text, removeBtn);
        favoriteList.appendChild(li);
    });
}

async function copyQuote() {
    if (!currentQuote) return;

    const text =
        `"${currentQuote.text}" — ${currentQuote.author}`;

    try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied!";

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 1500);
    } catch (error) {
        alert("Clipboard unavailable. Please copy manually.");
    }
}

newQuoteBtn.addEventListener("click", generateQuote);
favoriteBtn.addEventListener("click", addFavorite);
copyBtn.addEventListener("click", copyQuote);
categoryFilter.addEventListener("change", generateQuote);

generateQuote();
renderFavorites();
