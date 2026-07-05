const student = JSON.parse(localStorage.getItem("student"));

const form = document.getElementById("passwordForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword !== confirmPassword) {

        message.style.color = "red";
        message.textContent = "Passwords do not match.";

        return;
    }

    const response = await fetch("/changepassword/" + student._id, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            currentPassword,
            newPassword

        })

    });

    const result = await response.json();

    message.style.color = response.ok ? "green" : "red";
    message.textContent = result.message;

    if (response.ok) {
        form.reset();
    }

});