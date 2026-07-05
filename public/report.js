async function loadReports() {
    try {
        const response = await fetch("/reports");
        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();

        document.getElementById("totalBooks").textContent = data.totalBooks;
        document.getElementById("totalStudents").textContent = data.totalStudents;
        document.getElementById("issuedBooks").textContent = data.issuedBooks;
        document.getElementById("overdueBooks").textContent = data.overdueBooks;

        fillTable("booksTable", data.books, book => `
            <tr>
                <td>${book.title || "-"}</td>
                <td>${book.author || "-"}</td>
                <td>${book.category || "-"}</td>
                <td>${book.quantity ?? "-"}</td>
            </tr>
        `);

        fillTable("studentsTable", data.students, student => `
            <tr>
                <td>${student.name || "-"}</td>
                <td>${student.email || "-"}</td>
                <td>${student.studentId ?? "-"}</td>
                <td>${student.department || "-"}</td>
            </tr>
        `);

        fillTable("issuedTable", data.issued, issued => `
            <tr>
                <td>${issued.studentName || "-"}</td>
                <td>${issued.bookTitle || "-"}</td>
                <td>${issued.isbn || "-"}</td>
                <td>${formatDate(issued.issueDate)}</td>
                <td>${formatDate(issued.returnDate)}</td>
                <td>${issued.status || "-"}</td>
            </tr>
        `);

        fillTable("overdueTable", data.overdue, overdue => `
            <tr>
                <td>${overdue.studentName || "-"}</td>
                <td>${overdue.bookTitle || "-"}</td>
                <td>${overdue.isbn || "-"}</td>
                <td>${formatDate(overdue.issueDate)}</td>
                <td>${formatDate(overdue.returnDate)}</td>
                <td>${overdue.status || "-"}</td>
            </tr>
        `);
    } catch (error) {
        console.error("Error loading reports:", error);
        const tables = ["booksTable", "studentsTable", "issuedTable", "overdueTable"];
        tables.forEach(tableId => {
            const tableBody = document.getElementById(tableId);
            if (tableBody) {
                tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: red;">Unable to load report data</td></tr>`;
            }
        });
    }
}

function fillTable(tableId, items, rowRenderer) {
    const tableBody = document.getElementById(tableId);
    if (!tableBody) return;

    if (!Array.isArray(items) || items.length === 0) {
        const colspan = tableId === "booksTable" || tableId === "studentsTable" ? 4 : 6;
        tableBody.innerHTML = `<tr><td colspan="${colspan}" style="text-align: center; color: #555;">No records found</td></tr>`;
        return;
    }

    tableBody.innerHTML = items.map(rowRenderer).join("");
}

function formatDate(dateValue) {
    if (!dateValue) return "-";
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "-";
    return date.toLocaleDateString();
}

loadReports();