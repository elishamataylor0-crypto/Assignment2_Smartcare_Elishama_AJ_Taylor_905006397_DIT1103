/* =====================================================================
   dashboard.js – the Student Dashboard
   Shows the student's saved rooms and the enquiries they have sent.
   ===================================================================== */

/* Called by the "Remove" button on a saved room */
function removeSaved(id) {
  store.set("ss_saved", store.get("ss_saved", []).filter(x => x !== id));
  drawDashboard();
}

function drawDashboard() {
  const user = store.get("ss_user", null);
  if (!user) { location.href = "login.html"; return; }   // not logged in → login page

  document.getElementById("dName").textContent = "Welcome, " + user.name.split(" ")[0];

  /* Saved rooms */
  const savedRooms = store.get("ss_saved", [])
    .map(id => LISTINGS.find(room => room.id === id))
    .filter(Boolean);
  document.getElementById("savedGrid").innerHTML = savedRooms.length
    ? savedRooms.map(room => roomCard(room, { remove: true })).join("")
    : '<div class="empty">You have not saved any rooms yet. <a href="accommodation.html"><strong>Find accommodation</strong></a></div>';

  /* Enquiries */
  const enquiries = store.get("ss_enquiries", []);
  document.getElementById("enqList").innerHTML = enquiries.length
    ? enquiries.map(e => `<div class="enq"><strong>${escapeHTML(e.subject)}</strong>${escapeHTML(e.message)}<br><small>${escapeHTML(e.date)}</small></div>`).join("")
    : '<div class="empty">No enquiries sent yet. <a href="contact.html"><strong>Contact us</strong></a></div>';
}

document.addEventListener("DOMContentLoaded", () => {
  drawDashboard();
  document.getElementById("logout").addEventListener("click", () => {
    store.remove("ss_user");
    location.href = "index.html";
  });
});
