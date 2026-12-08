// ================================
// BOOMMARLEY - Logique principale
// ================================

document.addEventListener("DOMContentLoaded", () => {
  renderStories();
  renderPosts();
  renderSuggestions();
  setupInteractions();
});

// ----- STORIES -----
function renderStories() {
  const container = document.getElementById("stories-bar");
  if (!container) return;

  container.innerHTML = stories.map(story => `
    <div class="story-item" onclick="openStory('${story.username}')">
      <div class="story-avatar-wrapper ${story.hasNew ? '' : 'seen'} ${story.isOwn ? 'own' : ''}">
        <img src="${story.avatar}" alt="${story.username}" class="story-avatar">
        ${story.isOwn ? '<div class="story-add">+</div>' : ''}
      </div>
      <span class="story-username">${story.isOwn ? 'Votre story' : story.username}</span>
    </div>
  `).join("");
}

// ----- POSTS -----
function renderPosts() {
  const container = document.getElementById("posts-container");
  if (!container) return;

  container.innerHTML = posts.map(post => `
    <article class="post" data-id="${post.id}">
      <div class="post-header">
        <img src="${post.avatar}" alt="${post.username}" class="post-avatar">
        <a href="profile.html" class="post-username">${post.username}</a>
        <button class="post-more" title="Plus">⋯</button>
      </div>
      <img src="${post.image}" alt="Post" class="post-image" loading="lazy">
      <div class="post-actions">
        <button class="like-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})" title="J'aime">
          ${post.liked ? '❤️' : '🤍'}
        </button>
        <button title="Commenter">💬</button>
        <button title="Partager">✈️</button>
        <button class="saved ${post.saved ? 'saved' : ''}" onclick="toggleSave(${post.id})" title="Enregistrer" style="margin-left:auto">
          ${post.saved ? '🔖' : '📑'}
        </button>
      </div>
      <div class="post-likes">${formatNumber(post.likes)} J'aime</div>
      <div class="post-caption">
        <strong>${post.username}</strong>${post.caption}
      </div>
      <div class="post-comments-link">Voir les ${formatNumber(post.comments)} commentaires</div>
      <div class="post-time">${post.time}</div>
    </article>
  `).join("");
}

// ----- SUGGESTIONS -----
function renderSuggestions() {
  const container = document.getElementById("suggestions-list");
  if (!container) return;

  container.innerHTML = suggestions.map(s => `
    <div class="suggestion-item">
      <img src="${s.avatar}" alt="${s.username}">
      <div class="suggestion-info">
        <div class="username">${s.username}</div>
        <div class="mutual">${s.mutual}</div>
      </div>
      <button class="follow-btn" onclick="toggleFollow(this)">Suivre</button>
    </div>
  `).join("");
}

// ----- EXPLORE -----
function renderExplore() {
  const container = document.getElementById("explore-grid");
  if (!container) return;

  container.innerHTML = explorePosts.map(p => `
    <div class="explore-item">
      <img src="${p.image}" alt="Explore" loading="lazy">
      <div class="overlay">
        <span>❤️ ${formatNumber(p.likes)}</span>
      </div>
    </div>
  `).join("");
}

// ----- PROFILE -----
function renderProfile() {
  const grid = document.getElementById("profile-grid");
  if (!grid) return;

  grid.innerHTML = profilePosts.map(p => `
    <div class="profile-grid-item">
      <img src="${p.image}" alt="Post" loading="lazy">
      <div class="overlay">
        <span>❤️ ${formatNumber(p.likes)}</span>
      </div>
    </div>
  `).join("");
}

// ----- INTERACTIONS -----
function setupInteractions() {
  // Highlight active nav
  const path = window.location.pathname;
  document.querySelectorAll(".nav-link, .bottom-nav a").forEach(link => {
    if (link.getAttribute("href") && path.includes(link.getAttribute("href"))) {
      link.classList.add("active");
    }
  });
}

function toggleLike(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;

  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;

  const btn = document.querySelector(`.post[data-id="${postId}"] .like-btn`);
  const likesEl = document.querySelector(`.post[data-id="${postId}"] .post-likes`);

  if (btn) {
    btn.classList.toggle("liked", post.liked);
    btn.innerHTML = post.liked ? "❤️" : "🤍";
  }
  if (likesEl) {
    likesEl.textContent = `${formatNumber(post.likes)} J'aime`;
  }
}

function toggleSave(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;

  post.saved = !post.saved;
  const btn = document.querySelector(`.post[data-id="${postId}"] .saved`);
  if (btn) {
    btn.innerHTML = post.saved ? "🔖" : "📑";
  }
}

function toggleFollow(btn) {
  if (btn.classList.contains("following")) {
    btn.classList.remove("following");
    btn.textContent = "Suivre";
  } else {
    btn.classList.add("following");
    btn.textContent = "Abonné";
  }
}

function openStory(username) {
  const viewer = document.getElementById("story-viewer");
  if (!viewer) return;

  const story = stories.find(s => s.username === username) || stories[0];
  document.getElementById("story-user-avatar").src = story.avatar;
  document.getElementById("story-username").textContent = story.username;
  document.getElementById("story-image").src = `https://picsum.photos/id/${Math.floor(Math.random()*100)+50}/400/700`;

  viewer.classList.add("active");

  // Simple progress animation
  const fill = document.querySelector(".story-progress-bar .fill");
  fill.style.width = "0%";
  let progress = 0;
  const interval = setInterval(() => {
    progress += 2;
    fill.style.width = progress + "%";
    if (progress >= 100) {
      clearInterval(interval);
      closeStory();
    }
  }, 100);

  viewer.dataset.interval = interval;
}

function closeStory() {
  const viewer = document.getElementById("story-viewer");
  if (viewer) {
    viewer.classList.remove("active");
    if (viewer.dataset.interval) clearInterval(Number(viewer.dataset.interval));
  }
}

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

// Close story on click outside or Escape
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeStory();
});

// ----- DARK MODE -----
function initTheme() {
  const saved = localStorage.getItem("booom-theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeButton(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("booom-theme", next);
  updateThemeButton(next);
}

function updateThemeButton(theme) {
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.querySelector(".value").textContent = theme === "dark" ? "Sombre" : "Clair";
  }
}

// ----- CREATE POST -----
function openCreatePost() {
  document.getElementById("create-modal")?.classList.add("active");
}

function closeCreatePost() {
  document.getElementById("create-modal")?.classList.remove("active");
  const preview = document.getElementById("create-preview-img");
  const placeholder = document.getElementById("create-placeholder");
  if (preview) preview.style.display = "none";
  if (placeholder) placeholder.style.display = "flex";
  document.getElementById("create-caption").value = "";
}

function handleImageSelect(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById("create-preview-img");
    const placeholder = document.getElementById("create-placeholder");
    if (preview) {
      preview.src = e.target.result;
      preview.style.display = "block";
    }
    if (placeholder) placeholder.style.display = "none";
  };
  reader.readAsDataURL(file);
}

function publishPost() {
  const caption = document.getElementById("create-caption")?.value || "";
  const preview = document.getElementById("create-preview-img");
  const imageSrc = preview?.src;

  if (!imageSrc || preview.style.display === "none") {
    alert("Ajoute une image d’abord !");
    return;
  }

  // Add to beginning of posts
  const newPost = {
    id: Date.now(),
    username: currentUser.username,
    avatar: currentUser.avatar,
    image: imageSrc,
    caption: caption,
    likes: 0,
    comments: 0,
    time: "Maintenant",
    liked: false,
    saved: false
  };
  posts.unshift(newPost);
  renderPosts();
  closeCreatePost();
  alert("Publication créée avec succès ! 🎉");
}

// ----- MESSAGES -----
let activeConversation = null;

function renderConversations() {
  const container = document.getElementById("conversations-list");
  if (!container) return;

  container.innerHTML = conversations.map(c => `
    <div class="conversation-item ${activeConversation === c.id ? 'active' : ''}" onclick="openConversation(${c.id})">
      <img src="${c.avatar}" alt="${c.username}">
      <div class="conversation-info">
        <div class="name">${c.username}</div>
        <div class="preview">${c.lastMessage}</div>
      </div>
      <div class="conversation-meta">
        <div>${c.time}</div>
        ${c.unread > 0 ? `<div style="background:var(--primary);color:white;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;margin-top:4px;margin-left:auto">${c.unread}</div>` : ''}
      </div>
    </div>
  `).join("");
}

function openConversation(id) {
  activeConversation = id;
  const conv = conversations.find(c => c.id === id);
  if (!conv) return;

  renderConversations();

  const chatArea = document.getElementById("chat-area");
  if (!chatArea) return;

  chatArea.classList.add("active");
  chatArea.innerHTML = `
    <div class="chat-header">
      <button onclick="closeChat()" style="font-size:1.3rem;margin-right:8px">←</button>
      <img src="${conv.avatar}" alt="${conv.username}">
      <div>
        <div style="font-weight:600">${conv.username}</div>
        <div style="font-size:0.8rem;color:var(--text-secondary)">En ligne</div>
      </div>
    </div>
    <div class="chat-messages" id="chat-messages">
      ${conv.messages.map(m => `
        <div class="message ${m.from === 'me' ? 'sent' : 'received'}">${m.text}</div>
      `).join("")}
    </div>
    <div class="chat-input-area">
      <input type="text" id="message-input" placeholder="Message..." onkeydown="if(event.key==='Enter') sendMessage()">
      <button onclick="sendMessage()">➤</button>
    </div>
  `;

  // Scroll to bottom
  setTimeout(() => {
    const msgs = document.getElementById("chat-messages");
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }, 50);
}

function closeChat() {
  document.getElementById("chat-area")?.classList.remove("active");
  activeConversation = null;
  renderConversations();
}

function sendMessage() {
  const input = document.getElementById("message-input");
  const text = input?.value.trim();
  if (!text || !activeConversation) return;

  const conv = conversations.find(c => c.id === activeConversation);
  if (!conv) return;

  conv.messages.push({ from: "me", text, time: "Maintenant" });
  conv.lastMessage = text;
  conv.time = "Maintenant";

  openConversation(activeConversation);
  input.value = "";
}

// ----- REELS -----
function renderReels() {
  const container = document.getElementById("reels-container");
  if (!container) return;

  container.innerHTML = reels.map(r => `
    <div class="reel">
      <img src="${r.video}" alt="Reel">
      <div class="reel-actions">
        <button onclick="this.innerHTML = this.innerHTML.includes('❤️') ? '🤍' : '❤️'">🤍</button>
        <span>${formatNumber(r.likes)}</span>
        <button>💬</button>
        <span>${formatNumber(r.comments)}</span>
        <button>✈️</button>
        <button>🔖</button>
      </div>
      <div class="reel-overlay">
        <div class="reel-user">
          <img src="${r.avatar}" alt="${r.username}">
          <strong>${r.username}</strong>
          <button class="btn btn-primary" style="padding:4px 12px;font-size:0.8rem;margin-left:8px">Suivre</button>
        </div>
        <div>${r.caption}</div>
      </div>
    </div>
  `).join("");
}

// Init theme on load
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
});

// ----- TOAST SYSTEM -----
function showToast(message, duration = 2500) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ----- DOUBLE TAP TO LIKE -----
function setupDoubleTap() {
  document.querySelectorAll(".post-image-wrapper").forEach(wrapper => {
    let lastTap = 0;
    wrapper.addEventListener("click", (e) => {
      const now = Date.now();
      if (now - lastTap < 300) {
        const postId = Number(wrapper.closest(".post").dataset.id);
        const post = posts.find(p => p.id === postId);
        if (post && !post.liked) {
          toggleLike(postId);
        }
        // Animate heart
        const heart = wrapper.querySelector(".double-tap-heart");
        if (heart) {
          heart.classList.remove("animate");
          void heart.offsetWidth;
          heart.classList.add("animate");
        }
      }
      lastTap = now;
    });
  });
}

// Override renderPosts to include double-tap
const originalRenderPosts = renderPosts;
renderPosts = function() {
  const container = document.getElementById("posts-container");
  if (!container) return;

  container.innerHTML = posts.map(post => `
    <article class="post" data-id="${post.id}">
      <div class="post-header">
        <img src="${post.avatar}" alt="${post.username}" class="post-avatar">
        <a href="profile.html" class="post-username">${post.username}</a>
        <button class="post-more" title="Plus">⋯</button>
      </div>
      <div class="post-image-wrapper">
        <img src="${post.image}" alt="Post" class="post-image" loading="lazy">
        <div class="double-tap-heart">❤️</div>
      </div>
      <div class="post-actions">
        <button class="like-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})" title="J'aime">
          ${post.liked ? '❤️' : '🤍'}
        </button>
        <button title="Commenter">💬</button>
        <button title="Partager">✈️</button>
        <button class="saved ${post.saved ? 'saved' : ''}" onclick="toggleSave(${post.id})" title="Enregistrer" style="margin-left:auto">
          ${post.saved ? '🔖' : '📑'}
        </button>
      </div>
      <div class="post-likes">${formatNumber(post.likes)} J'aime</div>
      <div class="post-caption">
        <strong>${post.username}</strong>${post.caption}
      </div>
      <div class="post-comments-link">Voir les ${formatNumber(post.comments)} commentaires</div>
      <div class="post-time">${post.time}</div>
    </article>
  `).join("");
  
  setupDoubleTap();
};

// ----- NOTIFICATIONS -----
function renderNotifications() {
  const container = document.getElementById("notifications-list");
  if (!container) return;

  container.innerHTML = notifications.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <img src="${n.avatar}" alt="${n.user}" class="avatar">
      <div class="notif-content">
        <strong>${n.user}</strong> ${n.text}
        <span class="notif-time">${n.time}</span>
      </div>
      ${n.postImage ? `<img src="${n.postImage}" class="post-thumb" alt="">` : ''}
      ${n.type === 'follow' ? `<button class="notif-follow-btn" onclick="this.textContent='Abonné';this.style.background='#efefef';this.style.color='var(--text)';showToast('Abonnement ajouté')">Suivre</button>` : ''}
    </div>
  `).join("");
}

// ----- SAVED -----
function renderSaved() {
  const grid = document.getElementById("saved-grid");
  if (!grid) return;

  grid.innerHTML = savedPosts.map(p => `
    <div class="profile-grid-item">
      <img src="${p.image}" alt="Saved" loading="lazy">
      <div class="overlay">
        <span>❤️ ${formatNumber(p.likes)}</span>
      </div>
    </div>
  `).join("");
}

// ----- SEARCH -----
function handleSearch(query) {
  const results = document.getElementById("search-results");
  if (!results) return;

  query = query.toLowerCase().trim();
  if (!query) {
    results.innerHTML = `<div style="padding:40px;text-align:center;color:var(--text-secondary)">Recherchez des comptes...</div>`;
    return;
  }

  const allUsers = [
    ...stories.map(s => ({ username: s.username, avatar: s.avatar })),
    ...suggestions.map(s => ({ username: s.username, avatar: s.avatar, fullName: s.fullName })),
    { username: currentUser.username, avatar: currentUser.avatar, fullName: currentUser.fullName }
  ];

  const filtered = allUsers.filter(u => 
    u.username.toLowerCase().includes(query) || 
    (u.fullName && u.fullName.toLowerCase().includes(query))
  );

  if (filtered.length === 0) {
    results.innerHTML = `<div style="padding:40px;text-align:center;color:var(--text-secondary)">Aucun résultat pour "${query}"</div>`;
    return;
  }

  results.innerHTML = filtered.map(u => `
    <div class="search-user" onclick="location.href='profile.html'">
      <img src="${u.avatar}" alt="${u.username}">
      <div>
        <div style="font-weight:600">${u.username}</div>
        ${u.fullName ? `<div style="color:var(--text-secondary);font-size:0.85rem">${u.fullName}</div>` : ''}
      </div>
    </div>
  `).join("");
}

// ----- EDIT PROFILE -----
function openEditProfile() {
  const modal = document.getElementById("edit-profile-modal");
  if (!modal) return;
  document.getElementById("edit-username").value = currentUser.username;
  document.getElementById("edit-fullname").value = currentUser.fullName;
  document.getElementById("edit-bio").value = currentUser.bio;
  modal.classList.add("active");
}

function closeEditProfile() {
  document.getElementById("edit-profile-modal")?.classList.remove("active");
}

function saveProfile() {
  currentUser.username = document.getElementById("edit-username").value;
  currentUser.fullName = document.getElementById("edit-fullname").value;
  currentUser.bio = document.getElementById("edit-bio").value;
  closeEditProfile();
  showToast("Profil mis à jour ✓");
  // Refresh if on profile page
  if (document.querySelector(".profile-username")) {
    document.querySelector(".profile-username").textContent = currentUser.username;
    document.querySelector(".profile-bio").innerHTML = `<div class="name">${currentUser.fullName}</div>${currentUser.bio.replace(/\n/g, "<br>")}`;
  }
}

// ----- AUTH -----
function handleLogin(e) {
  e.preventDefault();
  const user = document.getElementById("login-user").value;
  const pass = document.getElementById("login-pass").value;
  if (user && pass) {
    localStorage.setItem("booom-logged", "true");
    showToast("Connexion réussie 🎉");
    setTimeout(() => location.href = "index.html", 800);
  } else {
    showToast("Remplis tous les champs");
  }
}

function handleRegister(e) {
  e.preventDefault();
  const user = document.getElementById("reg-user").value;
  const pass = document.getElementById("reg-pass").value;
  if (user && pass) {
    localStorage.setItem("booom-logged", "true");
    showToast("Compte créé avec succès 🎉");
    setTimeout(() => location.href = "index.html", 800);
  } else {
    showToast("Remplis tous les champs");
  }
}

function logout() {
  localStorage.removeItem("booom-logged");
  showToast("Déconnecté");
  setTimeout(() => location.href = "login.html", 600);
}

// Enhance toggleLike and toggleSave with toasts
const _toggleLike = toggleLike;
toggleLike = function(postId) {
  _toggleLike(postId);
  const post = posts.find(p => p.id === postId);
  if (post?.liked) showToast("Publication aimée");
};

const _toggleSave = toggleSave;
toggleSave = function(postId) {
  _toggleSave(postId);
  const post = posts.find(p => p.id === postId);
  showToast(post?.saved ? "Enregistré dans les favoris" : "Retiré des favoris");
};

const _toggleFollow = toggleFollow;
toggleFollow = function(btn) {
  _toggleFollow(btn);
  showToast(btn.classList.contains("following") ? "Abonnement ajouté" : "Abonnement retiré");
};

const _publishPost = publishPost;
publishPost = function() {
  const preview = document.getElementById("create-preview-img");
  if (!preview || preview.style.display === "none") {
    showToast("Ajoute une image d'abord !");
    return;
  }
  _publishPost();
  showToast("Publication partagée 🎉");
};
