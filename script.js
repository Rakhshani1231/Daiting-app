const profiles = [
  {
    id: 1,
    name: "Emma",
    age: 26,
    bio: "Creative designer who loves good food, weekend trips and live music.",
    interests: ["Travel", "Music", "Food"],
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Daniel",
    age: 29,
    bio: "Software developer, coffee lover and enthusiastic mountain hiker.",
    interests: ["Hiking", "Coffee", "Technology"],
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Sophia",
    age: 25,
    bio: "A positive person who enjoys photography, books and exploring new places.",
    interests: ["Photography", "Books", "Travel"],
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Michael",
    age: 31,
    bio: "Easygoing entrepreneur looking for someone to share adventures with.",
    interests: ["Business", "Fitness", "Movies"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Olivia",
    age: 28,
    bio: "Teacher, dog lover and weekend baker. I believe in kindness and laughter.",
    interests: ["Animals", "Baking", "Nature"],
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "James",
    age: 30,
    bio: "Fitness enthusiast who enjoys cooking and discovering great restaurants.",
    interests: ["Fitness", "Cooking", "Restaurants"],
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80"
  }
];

let currentUser = JSON.parse(localStorage.getItem("datingUser")) || null;
let likedProfiles = JSON.parse(localStorage.getItem("likedProfiles")) || [];
let matches = JSON.parse(localStorage.getItem("datingMatches")) || [];
let conversations = JSON.parse(localStorage.getItem("conversations")) || {};
let selectedMatchId = null;

const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("[data-page]");
const logoutButton = document.getElementById("logoutButton");
const notification = document.getElementById("notification");

function showPage(pageId) {
  pages.forEach((page) => {
    page.classList.remove("active-page");
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active-page");
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  if (pageId === "discover") {
    renderProfiles();
  }

  if (pageId === "matches") {
    renderMatches();
  }

  if (pageId === "profile") {
    loadProfile();
  }

  if (pageId === "messages") {
    renderConversationUsers();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});

function showNotification(message) {
  notification.textContent = message;
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

function renderProfiles() {
  const profileCards = document.getElementById("profileCards");

  profileCards.innerHTML = profiles.map((profile) => {
    const alreadyLiked = likedProfiles.includes(profile.id);

    return `
      <article class="profile-card">
        <img src="${profile.image}" alt="${profile.name}">
        <div class="profile-card-content">
          <h3>${profile.name}, ${profile.age}</h3>
          <p>${profile.bio}</p>

          <div class="interests">
            ${profile.interests.map((interest) => `
              <span class="interest">${interest}</span>
            `).join("")}
          </div>

          <div class="card-actions">
            <button class="pass-button" onclick="passProfile(${profile.id})">
              Pass
            </button>

            <button class="primary-button"
              onclick="likeProfile(${profile.id})"
              ${alreadyLiked ? "disabled" : ""}>
              ${alreadyLiked ? "Liked" : "Like"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function likeProfile(profileId) {
  const profile = profiles.find((item) => item.id === profileId);

  if (!likedProfiles.includes(profileId)) {
    likedProfiles.push(profileId);
    localStorage.setItem("likedProfiles", JSON.stringify(likedProfiles));

    if (!matches.includes(profileId)) {
      matches.push(profileId);
      localStorage.setItem("datingMatches", JSON.stringify(matches));
    }

    showNotification(`It's a match with ${profile.name}!`);
    renderProfiles();
  }
}

function passProfile(profileId) {
  const profile = profiles.find((item) => item.id === profileId);

  showNotification(`You passed on ${profile.name}.`);
}

function renderMatches() {
  const matchesList = document.getElementById("matchesList");

  if (matches.length === 0) {
    matchesList.innerHTML = `
      <p class="empty-message">
        You do not have any matches yet. Visit Discover and like someone.
      </p>
    `;
    return;
  }

  matchesList.innerHTML = matches.map((matchId) => {
    const profile = profiles.find((item) => item.id === matchId);

    return `
      <article class="match-card">
        <img src="${profile.image}" alt="${profile.name}">
        <h3>${profile.name}, ${profile.age}</h3>
        <button class="primary-button" onclick="openConversation(${profile.id})">
          Message
        </button>
      </article>
    `;
  }).join("");
}

function loadProfile() {
  const savedProfile = JSON.parse(localStorage.getItem("datingProfile"));

  const profile = savedProfile || {
    name: currentUser ? currentUser.name : "Your Name",
    age: currentUser ? currentUser.age : 18,
    bio: "Tell people something interesting about yourself.",
    interests: "Travel, music, food",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  };

  document.getElementById("profileName").value = profile.name;
  document.getElementById("profileAge").value = profile.age;
  document.getElementById("profileBio").value = profile.bio;
  document.getElementById("profileInterests").value = profile.interests;
  document.getElementById("profileImagePreview").src = profile.image;
}

document.getElementById("registerForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const age = Number(document.getElementById("registerAge").value);
  const gender = document.getElementById("registerGender").value;
  const preferredGender = document.getElementById("preferredGender").value;
  const message = document.getElementById("registerMessage");

  if (age < 18) {
    message.textContent = "You must be at least 18 years old to register.";
    message.className = "form-message error-message";
    return;
  }

  const user = {
    name,
    email,
    age,
    gender,
    preferredGender
  };

  localStorage.setItem("datingUser", JSON.stringify(user));
  currentUser = user;

  message.textContent = "Account created successfully. You can now log in.";
  message.className = "form-message success-message";

  document.getElementById("registerForm").reset();

  setTimeout(() => {
    showPage("login");
  }, 1200);
});

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const message = document.getElementById("loginMessage");
  const savedUser = JSON.parse(localStorage.getItem("datingUser"));

  if (!savedUser || savedUser.email !== email) {
    message.textContent = "No account was found with this email.";
    message.className = "form-message error-message";
    return;
  }

  currentUser = savedUser;

  message.textContent = "Login successful!";
  message.className = "form-message success-message";

  updateLoginState();
  showNotification(`Welcome back, ${currentUser.name}!`);

  setTimeout(() => {
    showPage("discover");
  }, 800);
});

logoutButton.addEventListener("click", () => {
  currentUser = null;
  updateLoginState();
  showNotification("You have been logged out.");
  showPage("home");
});

function updateLoginState() {
  logoutButton.style.display = currentUser ? "inline-block" : "none";
}

document.getElementById("profileForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const savedProfile = {
    name: document.getElementById("profileName").value,
    age: document.getElementById("profileAge").value,
    bio: document.getElementById("profileBio").value,
    interests: document.getElementById("profileInterests").value,
    image: document.getElementById("profileImagePreview").src
  };

  localStorage.setItem("datingProfile", JSON.stringify(savedProfile));

  const message = document.getElementById("profileMessage");
  message.textContent = "Profile saved successfully.";
  message.className = "form-message success-message";

  showNotification("Your profile has been updated.");
});

document.getElementById("profileImageInput").addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (!file) {
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    document.getElementById("profileImagePreview").src = reader.result;
  };

  reader.readAsDataURL(file);
});

function renderConversationUsers() {
  const conversationUsers = document.getElementById("conversationUsers");

  if (matches.length === 0) {
    conversationUsers.innerHTML = `
      <p class="empty-message">No matches yet.</p>
    `;
    return;
  }

  conversationUsers.innerHTML = matches.map((matchId) => {
    const profile = profiles.find((item) => item.id === matchId);

    return `
      <button class="conversation-user ${
        selectedMatchId === profile.id ? "selected" : ""
      }" onclick="openConversation(${profile.id})">
        <img src="${profile.image}" alt="${profile.name}">
        <span>${profile.name}</span>
      </button>
    `;
  }).join("");
}

function openConversation(profileId) {
  selectedMatchId = profileId;
  showPage("messages");

  const profile = profiles.find((item) => item.id === profileId);
  document.getElementById("chatHeader").textContent =
    `Conversation with ${profile.name}`;

  if (!conversations[profileId]) {
    conversations[profileId] = [
      {
        text: `Hi! I'm ${profile.name}. Nice to meet you!`,
        type: "received"
      }
    ];

    localStorage.setItem("conversations", JSON.stringify(conversations));
  }

  renderConversationUsers();
  renderMessages();
}

function renderMessages() {
  const chatMessages = document.getElementById("chatMessages");

  if (!selectedMatchId) {
    chatMessages.innerHTML = `
      <p class="empty-message">Select a match to start chatting.</p>
    `;
    return;
  }

  const messages = conversations[selectedMatchId] || [];

  chatMessages.innerHTML = messages.map((message) => `
    <div class="message ${message.type}">
      ${message.text}
    </div>
  `).join("");

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

document.getElementById("messageForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedMatchId) {
    showNotification("Please select a match first.");
    return;
  }

  const messageInput = document.getElementById("messageInput");
  const text = messageInput.value.trim();

  if (!text) {
    return;
  }

  if (!conversations[selectedMatchId]) {
    conversations[selectedMatchId] = [];
  }

  conversations[selectedMatchId].push({
    text,
    type: "sent"
  });

  localStorage.setItem("conversations", JSON.stringify(conversations));

  messageInput.value = "";
  renderMessages();
});

updateLoginState();
renderProfiles();
