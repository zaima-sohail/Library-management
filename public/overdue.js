async function loadOverdueBooks() {

    const response = await fetch("/overduebooks");

    const books = await response.json();

    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    books.forEach((book, index) => {

        const today = new Date();

        const returnDate = new Date(book.returnDate);

        const lateDays = Math.floor(

            (today - returnDate) / (1000 * 60 * 60 * 24)

        );

        const fine = lateDays * 50;

        tableBody.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${book.studentName}</td>

            <td>${book.studentId}</td>

            <td>${book.bookTitle}</td>

            <td>${book.isbn}</td>

            <td>${new Date(book.issueDate).toLocaleDateString()}</td>

            <td>${new Date(book.returnDate).toLocaleDateString()}</td>

            <td>${lateDays}</td>

            <td>Rs. ${fine}</td>

            <td style="color:red;font-weight:bold;">

                Overdue

            </td>

            <td>

                <button class="returnBtn" data-id="${book._id}">

                    Return

                </button>

            </td>

        </tr>

        `;

    });

}
document.getElementById("studentTableBody").addEventListener("click", async (e) => {

    if (!e.target.classList.contains("returnBtn")) return;

    const id = e.target.dataset.id;

    const response = await fetch("/returnbook/" + id, {

        method: "PUT"

    });

    const data = await response.json();

    alert(data.message);

    loadOverdueBooks();

});
loadOverdueBooks();