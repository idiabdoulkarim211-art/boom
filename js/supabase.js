// ============================================
// BOOM - Supabase + Auth
// Projet: ntkvdegdmxppicdylmik
// ============================================
const SUPABASE_URL = "https://ntkvdegdmxppicdylmik.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50a3ZkZWdkbXhwcGljZHlsbWlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyODU5NzgsImV4cCI6MjExMTg2MTk3OH0.OdDVYXQPbVqDarnB0cB-ih8v4V1RzrfYkX_UUaD6tGU";

let supabaseClient = null;
let useSupabase = false;

(function initSupabase() {
  try {
    if (typeof window.supabase !== "undefined" && window.supabase.createClient) {
      supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      useSupabase = true;
      console.log("[BOOM] Supabase connecté:", SUPABASE_URL);
    } else {
      console.log("[BOOM] SDK Supabase non chargé — mode local");
      useSupabase = false;
    }
  } catch (e) {
    console.warn("[BOOM] Erreur Supabase, mode local:", e.message);
    useSupabase = false;
  }
})();

async function boomSignUp(email, password, username, fullName) {
  if (useSupabase && supabaseClient) {
    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { username, full_name: fullName } }
      });
      if (error) throw error;
    } catch (e) {
      // Si Supabase refuse, on laisse le fallback local du register.html
      throw e;
    }
    localStorage.setItem("boom-logged", "true");
    localStorage.setItem("boom-user", JSON.stringify({
      email,
      username: username || email.split("@")[0],
      fullName: fullName || username
    }));
    return { user: { email } };
  }
  const users = JSON.parse(localStorage.getItem("boom-users") || "[]");
  if (users.find(u => u.email === email || u.username === username)) {
    throw new Error("Ce compte existe déjà");
  }
  users.push({ email, password, username, fullName });
  localStorage.setItem("boom-users", JSON.stringify(users));
  localStorage.setItem("boom-logged", "true");
  localStorage.setItem("boom-user", JSON.stringify({ email, username, fullName }));
  return { user: { email } };
}

async function boomSignIn(emailOrUser, password) {
  if (useSupabase && supabaseClient) {
    let email = emailOrUser.includes("@") ? emailOrUser : emailOrUser + "@boom.app";
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
    localStorage.setItem("boom-logged", "true");
    localStorage.setItem("boom-user", JSON.stringify({
      email: data.user.email,
      username: data.user.user_metadata?.username || data.user.email.split("@")[0],
      fullName: data.user.user_metadata?.full_name || ""
    }));
    return data;
  }
  const users = JSON.parse(localStorage.getItem("boom-users") || "[]");
  const user = users.find(u =>
    (u.email === emailOrUser || u.username === emailOrUser) && u.password === password
  );
  if (!user) throw new Error("Identifiants incorrects");
  localStorage.setItem("boom-logged", "true");
  localStorage.setItem("boom-user", JSON.stringify({
    email: user.email, username: user.username, fullName: user.fullName
  }));
  return { user };
}

function boomSignOut() {
  if (useSupabase && supabaseClient) {
    supabaseClient.auth.signOut().catch(() => {});
  }
  localStorage.removeItem("boom-logged");
  localStorage.removeItem("boom-user");
  window.location.replace("login.html");
}

function boomIsLogged() {
  return localStorage.getItem("boom-logged") === "true";
}

function boomCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("boom-user") || "null");
  } catch {
    return null;
  }
}

function boomAuthGuard() {
  const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const publicPages = ["login.html", "register.html", ""];
  const logged = boomIsLogged();
  if (!logged && !publicPages.includes(page)) {
    window.location.replace("login.html");
    return false;
  }
  if (logged && (page === "login.html" || page === "register.html")) {
    window.location.replace("index.html");
    return false;
  }
  return true;
}

boomAuthGuard();
