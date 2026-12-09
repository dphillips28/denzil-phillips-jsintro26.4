
/* ========================================
   Lesson 10: Open API - Book Explorer
   South African Literature and Authors
   ======================================== */

// Select HTML elements

const booksButton = document.querySelector("#booksButton");
const authorsButton = document.querySelector("#authorsButton");
const results = document.querySelector("#results");
const statusMessage = document.querySelector("#status");
const resultsHeading = document.querySelector("#resultsHeading");

/* ========================================
   Reusable Functions
   ======================================== */

// Standardize text for comparison

function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");
}

// Create a reusable result card

function createCard(title, description, details) {
    const card = document.createElement("article");
    card.classList.add("result-card");

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    const extra = document.createElement("p");
    extra.textContent = details;

    card.appendChild(heading);
    card.appendChild(paragraph);
    card.appendChild(extra);

    results.appendChild(card);
}

/* ========================================
   Endpoint 1: Fetch South African Literature
   ======================================== */

function fetchBooks() {
    results.innerHTML = "";
    resultsHeading.textContent = "South African Literary Works";
    statusMessage.textContent = "Loading books...";

    booksButton.disabled = true;
    authorsButton.disabled = true;

    // Curated selection of literary works

    const selectedBooks = [
        { title: "Ways of Dying", author: "Zakes Mda" },
        { title: "Mother to Mother", author: "Sindiwe Magona" },
        { title: "Cry, the Beloved Country", author: "Alan Paton" },
        { title: "Disgrace", author: "Coetzee" },
        { title: "Born a Crime", author: "Trevor Noah" },
        { title: "A Dry White Season", author: "Brink" },
        { title: "The Promise", author: "Damon Galgut" },
        { title: "Mhudi", author: "Plaatje" },
        { title: "The Conservationist", author: "Nadine Gordimer" },
        { title: "Muriel at Metropolitan", author: "Miriam Tlali" },
        { title: "Maru", author: "Bessie Head" },
        { title: "Tsotsi", author: "Athol Fugard" }
    ];

    // Build the API search query

    const bookQuery = selectedBooks.map(book =>
        `(title:"${book.title}" AND author:"${book.author}")`
    ).join(" OR ");

    // Request book data from Open Library

    fetch("https://openlibrary.org/search.json?q=" +
        encodeURIComponent(bookQuery) +
        "&fields=title,author_name,first_publish_year,edition_count&limit=100")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to retrieve books.");
            }

            return response.json();
        })
        .then(data => {

            let bookCount = 0;

            // Prioritize records with more editions

            data.docs.sort((a, b) =>
                (b.edition_count || 0) - (a.edition_count || 0)
            );

            // Find one matching record for each selected book

            selectedBooks.forEach(selectedBook => {

                const matchingBook = data.docs.find(book =>
                    book.title &&
                    normalizeText(book.title) ===
                    normalizeText(selectedBook.title) &&
                    book.author_name?.some(author =>
                        normalizeText(author).includes(
                            normalizeText(selectedBook.author)
                        )
                    )
                );

                if (matchingBook) {

                    // Remove repeated author names

                    const uniqueNames = new Map();

                    matchingBook.author_name.forEach(author => {
                        const name = normalizeText(author);

                        if (!uniqueNames.has(name)) {
                            uniqueNames.set(name, author);
                        }
                    });

                    createCard(
                        matchingBook.title,
                        "Author: " +
                        Array.from(uniqueNames.values()).join(", "),
                        "First published: " +
                        (matchingBook.first_publish_year || "Unknown")
                    );

                    bookCount++;
                }
            });

            statusMessage.textContent = bookCount > 0
                ? bookCount + " literary works found."
                : "No matching literary works found.";
        })
        .catch(error => {
            statusMessage.textContent =
                "Unable to load books. Please try again.";

            console.error(error);
        })
        .finally(() => {
            booksButton.disabled = false;
            authorsButton.disabled = false;
        });
}

/* ========================================
   Endpoint 2: Fetch South African Authors
   ======================================== */

function fetchAuthors() {
    results.innerHTML = "";
    resultsHeading.textContent = "South African Authors";
    statusMessage.textContent = "Loading authors...";

    booksButton.disabled = true;
    authorsButton.disabled = true;

    // Curated selection of authors

    const selectedAuthors = [
        "Zakes Mda",
        "Nadine Gordimer",
        "J. M. Coetzee",
        "Alan Paton",
        "Sindiwe Magona",
        "Damon Galgut",
        "Trevor Noah",
        "André Brink",
        "Miriam Tlali",
        "Bessie Head",
        "Athol Fugard",
        "Lewis Nkosi",
        "Sol Plaatje"
    ];

    // Build the author search query

    const authorQuery = selectedAuthors.map(author =>
        `"${author}"`
    ).join(" OR ");

    // Request author data from Open Library

    fetch("https://openlibrary.org/search/authors.json?q=" +
        encodeURIComponent(authorQuery) +
        "&limit=100")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to retrieve authors.");
            }

            return response.json();
        })
        .then(data => {

            // Prioritize records with more cataloged works

            data.docs.sort((a, b) =>
                (b.work_count || 0) - (a.work_count || 0)
            );

            // Standardize known author name variations

            function normalizeAuthor(name) {
                let normalizedName = normalizeText(name);

                if (normalizedName === "andrephilippusbrink") {
                    normalizedName = "andrebrink";
                }

                if (normalizedName === "johnmaxwellcoetzee") {
                    normalizedName = "jmcoetzee";
                }

                if (normalizedName === "professorzakesmda") {
                    normalizedName = "zakesmda";
                }

                if (normalizedName === "solomontshekisoplaatje") {
                    normalizedName = "solplaatje";
                }

                return normalizedName;
            }

            // Sort selected authors alphabetically

            selectedAuthors.sort((a, b) =>
                a.localeCompare(b)
            );

            let authorCount = 0;

            // Find one matching record for each selected author

            selectedAuthors.forEach(selectedAuthor => {

                const matchingAuthor = data.docs.find(author =>
                    author.name &&
                    normalizeAuthor(author.name) ===
                    normalizeAuthor(selectedAuthor)
                );

                if (matchingAuthor) {
                    createCard(
                        selectedAuthor,
                        "Notable work (Open Library): " +
                        (matchingAuthor.top_work || "Not available"),
                        "Cataloged works: " +
                        (matchingAuthor.work_count ?? "Unknown")
                    );

                    authorCount++;
                }
            });

            statusMessage.textContent = authorCount > 0
                ? authorCount + " unique authors found."
                : "No matching authors found.";
        })
        .catch(error => {
            statusMessage.textContent =
                "Unable to load authors. Please try again.";

            console.error(error);
        })
        .finally(() => {
            booksButton.disabled = false;
            authorsButton.disabled = false;
        });
}

/* ========================================
   Event Listeners
   ======================================== */

booksButton.addEventListener("click", fetchBooks);
authorsButton.addEventListener("click", fetchAuthors);

// Load books when the page first opens

fetchBooks();
