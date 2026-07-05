const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    console.log("Sending Login Request...");

    try {

        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        console.log("Status:", response.status);

        const data = await response.json();

        console.log(data);

        alert(data.message);

        if (response.ok) {
            window.location.href = "dashboard.html";
        }

    } catch (err) {

        console.log(err);

    }

});