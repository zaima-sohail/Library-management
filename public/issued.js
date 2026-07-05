let students = [];
let books = [];

function init() {
    loadStudents();
    loadBooks();
    loadIssuedBooks();
}

// Load Students
async function loadStudents() {

    const response = await fetch("/students");

    students = await response.json();

    const select = document.getElementById("student");

    students.forEach(student => {

        select.innerHTML += `
            <option value="${student._id}">
                ${student.name} (${student.studentId})
            </option>
        `;

    });

}

// Load Books
async function loadBooks() {

    const response = await fetch("/books");

    books = await response.json();

    const select = document.getElementById("book");

    books.forEach(book => {

        select.innerHTML += `
            <option value="${book._id}">
                ${book.title}
            </option>
        `;

    });

}

// Issue Book
async function issueBook(e) {

    e.preventDefault();

    const studentId = document.getElementById("student").value;
    const bookId = document.getElementById("book").value;

    const student = students.find(s => s._id === studentId);
    const book = books.find(b => b._id === bookId);

    if (!student || !book) {

        alert("Please select Student and Book");

        return;

    }

    const issueDate = new Date();

    const returnDate = new Date();

    returnDate.setDate(returnDate.getDate() + 7);

    const payload = {

        studentId: student.studentId,

        studentName: student.name,

        bookId: book._id,

        bookTitle: book.title,

        isbn: book.isbn,

        issueDate,

        returnDate,

        status: "Issued"

    };

    const response = await fetch("/issuebook", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(payload)

    });

    const data = await response.json();

    alert(data.message);

    document.getElementById("issueForm").reset();

}

// Form Submit
document.getElementById("issueForm").addEventListener("submit", issueBook);

// Load Issued Books
async function loadIssuedBooks() {

    try {

        const response = await fetch("/issuedbooks");

        const issuedBooks = await response.json();

        const tableBody = document.getElementById("issuedBooksTable");

        tableBody.innerHTML = "";

        if (issuedBooks.length === 0) {

            tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center;">No issued books yet</td></tr>';

            return;

        }

        issuedBooks.forEach(book => {

            const issueDate = book.issueDate ? new Date(book.issueDate).toLocaleDateString() : "N/A";
            const returnDate = book.returnDate ? new Date(book.returnDate).toLocaleDateString() : "N/A";

            tableBody.innerHTML += `
                <tr>
                    <td>${book.studentName}</td>
                    <td>${book.studentId}</td>
                    <td>${book.bookTitle}</td>
                    <td>${book.isbn}</td>
                    <td>${issueDate}</td>
                    <td>${returnDate}</td>
                    <td>${book.status}</td>
                    <td>
                        ${book.status === "Issued"
                            ? `<button class="returnBtn" data-id="${book._id}">Return Book</button>`
                            : `<span style="color:lime;">Returned ✓</span>`}
                    </td>
                </tr>
            `;

        });

    } catch (error) {

        console.error("Error loading issued books:", error);

        document.getElementById("issuedBooksTable").innerHTML = '<tr><td colspan="7" style="text-align: center; color: red;">Error loading data</td></tr>';

    }

}
document.getElementById("issuedBooksTable").addEventListener("click", async (e) => {

    if (!e.target.classList.contains("returnBtn")) return;

    const id = e.target.dataset.id;

    const ok = confirm("Return this book?");

    if (!ok) return;

    const response = await fetch("/returnbook/" + id, {

        method: "PUT"

    });

    const data = await response.json();

    alert(data.message);

    loadIssuedBooks();

});

// Load Data
document.addEventListener("DOMContentLoaded", init);