const student = JSON.parse(localStorage.getItem("student"));

if (!student) {

    window.location.href = "studentlogin.html";

}

document.getElementById("studentName").textContent =
    "Welcome, " + student.name;

async function loadDashboard() {

    try {

        const response = await fetch("/studentdashboard/" + student._id);

        const data = await response.json();

        document.getElementById("availableBooks").textContent = data.availableBooks;

        document.getElementById("myIssuedBooks").textContent = data.myIssuedBooks;

        document.getElementById("myOverdueBooks").textContent = data.myOverdueBooks;

        document.getElementById("myFine").textContent = "Rs. " + data.myFine;

        const table = document.getElementById("issuedTable");

        table.innerHTML = "";

        data.issuedBooks.forEach(book => {

            table.innerHTML += `

            <tr>

                <td>${book.bookTitle}</td>

                <td>${new Date(book.issueDate).toLocaleDateString()}</td>

                <td>${new Date(book.returnDate).toLocaleDateString()}</td>

                <td>${book.status}</td>

            </tr>

            `;

        });

    }

    catch (err) {

        console.log(err);

    }

}

loadDashboard();