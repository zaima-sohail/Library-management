const bookForm = document.getElementById("bookForm");
const formStatus = document.getElementById("formStatus");
const tableBody = document.getElementById("bookTableBody");
const searchInput = document.getElementById("search");

const titleEl = document.getElementById("title");
const authorEl = document.getElementById("author");
const categoryEl = document.getElementById("category");
const isbnEl = document.getElementById("isbn");
const quantityEl = document.getElementById("quantity");

let booksCache = [];
let editingBookId = null;

function setStatus(msg, type = "info") {

    if (!formStatus) return;

    formStatus.style.color =
        type === "success"
            ? "lime"
            : type === "error"
            ? "tomato"
            : "cyan";

    formStatus.textContent = msg;
}

function escapeHtml(str) {

    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

async function loadBooks() {

    const response = await fetch("/books");

    const books = await response.json();

    booksCache = books;

    renderBooks(books);

}



  function renderBooks(books) {

    tableBody.innerHTML = "";

    const filter = (searchInput?.value || "").toLowerCase();

    const filteredBooks = books.filter(book => {

        return (
            book.title.toLowerCase().includes(filter) ||
            book.author.toLowerCase().includes(filter) ||
            book.category.toLowerCase().includes(filter) ||
            book.isbn.toLowerCase().includes(filter)
        );

    });

    filteredBooks.forEach((book, index) => {

        tableBody.innerHTML += `

        <tr>

            <td>${index + 1}</td>
            <td>${escapeHtml(book.title)}</td>
            <td>${escapeHtml(book.author)}</td>
            <td>${escapeHtml(book.category)}</td>
            <td>${escapeHtml(book.isbn)}</td>
            <td>${escapeHtml(book.quantity)}</td>

            <td>

                <button class="edit" data-id="${book._id}">
                    Update
                </button>

                <button class="delete" data-id="${book._id}">
                    Delete
                </button>

            </td>

        </tr>

        `;

    });

  }

bookForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const payload = {

        title: titleEl.value.trim(),

        author: authorEl.value.trim(),

        category: categoryEl.value.trim(),

        isbn: isbnEl.value.trim(),

        quantity: Number(quantityEl.value)

    };

    let response;

    if (editingBookId) {

        response = await fetch("/books/" + editingBookId, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(payload)

        });

    }

    else {

        response = await fetch("/addbook", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(payload)

        });

    }

    const data = await response.json();

    setStatus(data.message, "success");

    editingBookId = null;

    bookForm.reset();

    document.querySelector("#bookForm button").textContent = "Add Book";

    loadBooks();

});

tableBody.addEventListener("click", (e) => {

    if (e.target.classList.contains("edit")) {

        const id = e.target.dataset.id;

        const book = booksCache.find(b => b._id === id);

        editingBookId = id;

        titleEl.value = book.title;

        authorEl.value = book.author;

        categoryEl.value = book.category;

        isbnEl.value = book.isbn;

        quantityEl.value = book.quantity;

        document.querySelector("#bookForm button").textContent = "Update Book";

    }

});
tableBody.addEventListener("click", async (e) => {

    // UPDATE
    if (e.target.classList.contains("edit")) {

        const id = e.target.dataset.id;

        const book = booksCache.find(b => b._id === id);

        editingBookId = id;

        titleEl.value = book.title;
        authorEl.value = book.author;
        categoryEl.value = book.category;
        isbnEl.value = book.isbn;
        quantityEl.value = book.quantity;

        document.querySelector("#bookForm button").textContent = "Update Book";
    }

    // DELETE
    if (e.target.classList.contains("delete")) {

        const id = e.target.dataset.id;

        const ok = confirm("Delete this book?");

        if (!ok) return;

        const response = await fetch("/books/" + id, {

            method: "DELETE"

        });

        const data = await response.json();

        alert(data.message);

        loadBooks();

    }

});

if (searchInput) {

    searchInput.addEventListener("input", () => {

        renderBooks(booksCache);

    });

}

loadBooks();