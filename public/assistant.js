const chatWindow = document.getElementById("chat-window");
const questionInput = document.getElementById("question");
const sendBtn = document.getElementById("sendBtn");

window.addEventListener("DOMContentLoaded", () => {
    addMessage("assistant", "Hello! I’m your Library Assistant. Ask me to recommend books, search by title or author, or explore categories.");
});

sendBtn.addEventListener("click", askAI);
questionInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        askAI();
    }
});

function addMessage(sender, text) {
    const message = document.createElement("div");
    message.className = `chat-message ${sender}`;
    message.setAttribute("data-label", sender === "assistant" ? "Assistant" : "You");
    message.innerHTML = text.replace(/\n/g, "<br>");
    chatWindow.appendChild(message);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return message;
}

async function askAI() {
    const question = questionInput.value.trim();
    if (!question) {
        return;
    }

    addMessage("user", question);
    questionInput.value = "";

    const loadingMessage = addMessage("assistant", "Thinking... Please wait.");

    try {
        const response = await fetch("/assistant", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question })
        });

        const data = await response.json();
        loadingMessage.innerHTML = (data.reply || "Sorry, I did not get a response.").replace(/\n/g, "<br>");
    } catch (error) {
        loadingMessage.innerHTML = "Sorry, I could not connect to the assistant. Please try again.";
        console.error(error);
    }
}
