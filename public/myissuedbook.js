const tableBody = document.getElementById("issuedTableBody");
const search = document.getElementById("search");

const student = JSON.parse(localStorage.getItem("student"));

let issuedBooks = [];

async function loadIssuedBooks(){

    const response = await fetch("/studentissuedbooks/" + student._id);

    issuedBooks = await response.json();

    displayBooks(issuedBooks);

}

function displayBooks(data){

    tableBody.innerHTML = "";

    const filter = search.value.toLowerCase();

    const filtered = data.filter(book =>

        book.bookTitle.toLowerCase().includes(filter) ||

        book.isbn.toLowerCase().includes(filter)

    );

    filtered.forEach((book,index)=>{

        tableBody.innerHTML += `

        <tr>

        <td>${index+1}</td>

        <td>${book.bookTitle}</td>

        <td>${book.isbn}</td>

        <td>${new Date(book.issueDate).toLocaleDateString()}</td>

        <td>${new Date(book.returnDate).toLocaleDateString()}</td>

        <td>${book.status}</td>

        </tr>

        `;

    });

}

search.addEventListener("input",()=>{

    displayBooks(issuedBooks);

});

loadIssuedBooks();