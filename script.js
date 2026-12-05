// ============================================
// BOOMMARLEY - JS organisé comme Instagram
// ============================================
// 1. DONNEES - INTERIEUR (mémoire)
// 2. CONNEXION - INTERIEUR
// 3. AFFICHAGE - INTERIEUR
// 4. ACTIONS - INTERIEUR (Post, Like, Comment, Story, Chat, Amis, Panier, Profil)
// 5. ACTIONS - EXTERIEUR (Partage, WhatsApp, FB, Insta, Lien, QR, Telecharger)
// 6. DEMARRAGE
// ============================================

// ---------- 1. DONNEES - INTERIEUR ----------
let posts = JSON.parse(localStorage.getItem("boom") || "[]");
let stories = JSON.parse(localStorage.getItem("boomStory") || "[]");
let chats = JSON.parse(localStorage.getItem("boomChat") || "[]");
let abonnes = parseInt(localStorage.getItem("boomAbonnes") || "0");
let jeSuis = localStorage.getItem("boomSuis") == "oui";
let bio = localStorage.getItem("boomBio") || "BOOMMARLEY - Zinder, Niger";
let filtre = "tout";
let notif = 0;
let enFrancais = true;
let bloques = JSON.parse(localStorage.getItem("boomBloques") || "[]");
let prive = localStorage.getItem("boomPrive") == "oui";
let anniv = localStorage.getItem("boomAnniv") || "";
let userConnecte = localStorage.getItem("boomUser") || "";
let amis = JSON.parse(localStorage.getItem("boomAmis") || "[]");
let panier = JSON.parse(localStorage.getItem("boomPanier") || "[]");
let notifs = JSON.parse(localStorage.getItem("boomNotifs") || "[]");
let points = parseInt(localStorage.getItem("boomPoints") || "0");

if (localStorage.getItem("boomSombre") == "oui") document.body.classList.add("sombre");

function sauver() {
  localStorage.setItem("boom", JSON.stringify(posts));
  localStorage.setItem("boomStory", JSON.stringify(stories));
  localStorage.setItem("boomChat", JSON.stringify(chats));
  localStorage.setItem("boomAbonnes", abonnes);
  localStorage.setItem("boomSuis", jeSuis ? "oui" : "non");
  localStorage.setItem("boomBio", bio);
  localStorage.setItem("boomBloques", JSON.stringify(bloques));
  localStorage.setItem("boomPrive", prive ? "oui" : "non");
  localStorage.setItem("boomAnniv", anniv);
  localStorage.setItem("boomUser", userConnecte);
  localStorage.setItem("boomSombre", document.body.classList.contains("sombre") ? "oui" : "non");
  localStorage.setItem("boomAmis", JSON.stringify(amis));
  localStorage.setItem("boomPanier", JSON.stringify(panier));
  localStorage.setItem("boomNotifs", JSON.stringify(notifs));
  localStorage.setItem("boomPoints", points);
}

function ajouterPoints(n) {
  points += n;
  let tp = document.getElementById("txtPoints");
  if (tp) tp.innerText = points;
  let tb = document.getElementById("txtBadge");
  if (tb) tb.innerText = points > 100 ? "Legende" : points > 50 ? "Star" : points > 20 ? "Populaire" : "Debutant";
  sauver();
}

// ---------- 2. CONNEXION - INTERIEUR ----------
function connexion() {
  let n = document.getElementById("loginNom").value.trim();
  let p = document.getElementById("loginPass").value.trim();
  if (!n || !p) { alert("Mets nom + mot de passe"); return; }
  userConnecte = n;
  document.getElementById("nom").value = n;
  document.getElementById("nomProfil").innerText = n + " ✅";
  document.getElementById("bienvenue").innerText = "Bienvenue " + n + " !";
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("app").style.display = "block";
  ajouterPoints(10);
  sauver();
  afficher();
  alert("Connexion reussie ! Bienvenue " + n);
}

function deconnexion() {
  document.getElementById("app").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

// ---------- 3. AFFICHAGE - INTERIEUR ----------
function majSuivre() {
  document.getElementById("nbAbonnes").innerText = abonnes;
  document.getElementById("btnSuivre").innerText = jeSuis ? "Suivi" : "Suivre";
  document.getElementById("bioText").innerText = bio;
  let v = posts.reduce((s, p) => s + (p.vues || 0), 0);
  document.getElementById("totalVues").innerText = v;
  if (userConnecte) document.getElementById("nomProfil").innerText = userConnecte + " ✅";
  document.getElementById("txtPoints").innerTe
