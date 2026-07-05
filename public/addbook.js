const form = document.getElementById("bookForm");
const tableBody = document.getElementById("bookTableBody");
const status = document.getElementById("formStatus");

form.addEventListener("submit", addBook);

async function addBook(e){

e.preventDefault();

const book={

title:document.getElementById("title").value,
author:document.getElementById("author").value,
category:document.getElementById("category").value,
isbn:document.getElementById("isbn").value,
quantity:document.getElementById("quantity").value

};

const response=await fetch("/addbook",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(book)

});

const data=await response.json();

status.innerHTML=data.message;

form.reset();

loadBooks();

}

async function loadBooks(){

const response=await fetch("/books");

const books=await response.json();

tableBody.innerHTML="";

books.forEach((book,index)=>{

tableBody.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${book.title}</td>

<td>${book.author}</td>

<td>${book.category}</td>

<td>${book.isbn}</td>

<td>${book.quantity}</td>

<td>

<button>Edit</button>

<button>Delete</button>

</td>

</tr>

`;

});

}

loadBooks();