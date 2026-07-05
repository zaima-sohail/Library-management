const form = document.getElementById("studentLoginForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const response = await fetch("/studentlogin", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            email,

            password

        })

    });

    const data = await response.json();

    document.getElementById("message").textContent = data.message;

    if (response.ok) {

        localStorage.setItem("student", JSON.stringify(data.student));

        window.location.href = "studentdashboard.html";

    }

});