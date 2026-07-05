const tableBody = document.getElementById("overdueTableBody");
const search = document.getElementById("search");
const student = JSON.parse(localStorage.getItem("student"));

let overdueBooks = [];

async function loadOverdueBooks(){

    const response = await fetch("/studentoverdue/" + student._id);

    overdueBooks = await response.json();

    displayBooks(overdueBooks);

}

function displayBooks(data){

    tableBody.innerHTML = "";

    const filter = search ? (search.value || "").toLowerCase() : "";

    const filtered = filter
        ? data.filter(book =>
            (book.bookTitle || "").toLowerCase().includes(filter) ||
            (book.isbn || "").toLowerCase().includes(filter)
        )
        : data;

    filtered.forEach((book, index) => {

        tableBody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${book.bookTitle}</td>
            <td>${book.isbn}</td>
            <td>${new Date(book.returnDate).toLocaleDateString()}</td>
            <td>${book.lateDays}</td>
            <td>${book.fine !== undefined && book.fine !== null ? book.fine : (book.lateDays * 50)}</td>
            <td>${book.status}</td>
        </tr>
        `;

    });

}

if (search) {
    search.addEventListener("input", () => {
        displayBooks(overdueBooks);
    });
}

loadOverdueBooks();
