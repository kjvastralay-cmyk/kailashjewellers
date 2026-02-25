import { supabase } from "./supabase.js";

/* =========================
   GET SESSION
========================= */
export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

/* =========================
   LOGIN
========================= */
export async function loginUser(email, password) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return false;
  }
  return true;
}

/* =========================
   LOGOUT
========================= */
export async function logoutUser() {
  await supabase.auth.signOut();
  window.location.href = "../index.html";
}

/* =========================
   PROTECT PAGE
========================= */
export async function protectPage() {
  const session = await getSession();
  if (!session) {
    window.location.href = "../pages/login.html";
  }
}


/* -----------------------------------------
   OPTIONAL: AUTO LOGOUT AFTER INACTIVITY
   (COMMENT OUT IF NOT NEEDED)
----------------------------------------- */
/*
let idleTimer;

function resetIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(async () => {
    await supabase.auth.signOut();
    window.location.href = "../index.html";
  }, 30 * 60 * 1000); // 30 minutes
}

["mousemove","keydown","click","scroll"].forEach(evt => {
  document.addEventListener(evt, resetIdleTimer);
});

resetIdleTimer();
*/
