/* =========================================
   SESSION & ROUTE GUARD
========================================= */

// Run this on protected pages
document.addEventListener("DOMContentLoaded", async () => {
  const { data } = await supabase.auth.getSession();

  if (!data.session) {
    window.location.href = "../pages/login.html";
  }
});

// Optional: auto logout if session expires
supabase.auth.onAuthStateChange((event, session) => {
  if (!session) {
    window.location.href = "../pages/login.html";
  }
});
