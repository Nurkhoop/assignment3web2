const API_URL = "http://localhost:3000";

/* users */

async function createUser() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;

  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email })
  });

  const data = await res.json();
  alert("User created");
  console.log(data);
}

async function loadUsers() {
  const res = await fetch(`${API_URL}/users`);
  const users = await res.json();

  const list = document.getElementById("usersList");
  list.innerHTML = "";

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user._id} | ${user.username} | ${user.email} | deleted: ${user.isDeleted}`;
    list.appendChild(li);
  });
}

/* messages */

async function createMessage() {
  const sender = document.getElementById("sender").value;
  const receiver = document.getElementById("receiver").value;
  const chatId = document.getElementById("chatId").value;
  const text = document.getElementById("text").value;

  const res = await fetch(`${API_URL}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sender, receiver, chatId, text })
  });

  const data = await res.json();
  alert("Message sent");
  console.log(data);
}

async function loadMessages() {
  const res = await fetch(`${API_URL}/messages`);
  const messages = await res.json();

  const list = document.getElementById("messagesList");
  list.innerHTML = "";

  messages.forEach(msg => {
    const li = document.createElement("li");
    li.textContent = `${msg.sender?.username} → ${msg.receiver?.username}: ${msg.text}`;
    list.appendChild(li);
  });
}