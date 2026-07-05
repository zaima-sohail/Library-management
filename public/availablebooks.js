const tableBody = document.getElementById("bookTableBody");
const search = document.getElementById("search");

let books = [];

async function loadBooks(){

    const response = await fetch("/books");

    books = await response.json();

    displayBooks(books);

}

function displayBooks(data){

    tableBody.innerHTML = "";

    const filter = search.value.toLowerCase();

    const filtered = data.filter(book =>

        book.title.toLowerCase().includes(filter) ||

        book.author.toLowerCase().includes(filter) ||

        book.category.toLowerCase().includes(filter)

    );

    filtered.forEach((book,index)=>{

        tableBody.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${book.title}</td>

            <td>${book.author}</td>

            <td>${book.category}</td>

            <td>${book.isbn}</td>

            <td>${book.quantity}</td>

        </tr>

        `;

    });

}

search.addEventListener("input",()=>{

    displayBooks(books);

});

loadBooks();