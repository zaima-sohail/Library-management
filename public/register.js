console.log("Register JS Loaded");
const form = document.getElementById("registerForm");

form.addEventListener("submit", async function (e) {
console.log("Button Clicked");
    e.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
console.log({
    username,
    email,
    password
});
  const response = await fetch("/register", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        username,
        email,
        password
    })
});



    const data = await response.json();

    alert(data.message);

});