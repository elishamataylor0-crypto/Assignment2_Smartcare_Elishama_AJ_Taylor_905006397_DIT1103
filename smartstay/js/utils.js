/* =====================================================================
   utils.js – small helpers shared by every page
   - store      : read/write data in the browser (localStorage)
   - validate   : check a form's required fields
   - roomCard   : builds the HTML for one room card
   - toggleSave : save / un-save a room
   ===================================================================== */

/* ---- Browser storage (wrapped in try/catch so the site never breaks) ---- */
const store = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }
};

/* ---- Escape text before putting it into HTML (stops code injection) ---- */
function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

/* ---- Form validation ----------------------------------------------------
   Any input with the attribute  data-req  must be filled in.
   Optional extras:  type="email" is checked for a valid email,
                     data-min="6" sets a minimum length.
   Returns true when the whole form is valid. */
function validate(form) {
  let allGood = true;
  form.querySelectorAll("[data-req]").forEach(input => {
    let good = input.value.trim() !== "";
    if (good && input.type === "email") good = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
    if (good && input.dataset.min)      good = input.value.length >= Number(input.dataset.min);
    input.closest(".form-row").classList.toggle("invalid", !good);
    if (!good) allGood = false;
  });
  return allGood;
}

/* ---- Saved rooms ---- */
function toggleSave(id, button) {
  // Only signed-in students can save rooms
  if (!store.get("ss_user", null)) {
    if (confirm("Please log in to save rooms. Go to the login page?")) location.href = "login.html";
    return;
  }
  let saved = store.get("ss_saved", []);
  saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
  store.set("ss_saved", saved);

  if (button) {
    const isSaved = saved.includes(id);
    button.classList.toggle("saved", isSaved);
    button.textContent = isSaved ? "Saved ✓" : "Save";
  }
}

/* ---- One room card (used on Home, Accommodation and Dashboard) ----
   options.remove = true  → shows a "Remove" button instead of "Save"  */
function roomCard(room, options = {}) {
  const isSaved = store.get("ss_saved", []).includes(room.id);
  const imgStyle = room.pos ? `style="object-position:${room.pos}"` : "";
  const secondButton = options.remove
    ? `<button class="mini-btn" onclick="removeSaved(${room.id})">Remove</button>`
    : `<button class="mini-btn ${isSaved ? "saved" : ""}" onclick="toggleSave(${room.id}, this)">${isSaved ? "Saved ✓" : "Save"}</button>`;

  return `
  <article class="lcard">
    <a class="pic" href="details.html?id=${room.id}">
      <img src="${room.img}" ${imgStyle} alt="${room.type} in ${room.area}" loading="lazy">
      <span class="badge">${room.type}</span>
    </a>
    <div class="body">
      <h3>${room.type}</h3>
      <p class="area">${room.area} · ${room.distance} km to campus</p>
      <ul class="chips">${room.facilities.map(f => `<li>${f}</li>`).join("")}</ul>
      <p class="price">${money(room.price)} <small>/ month</small></p>
      <div class="actions">
        <a class="view" href="details.html?id=${room.id}">View details</a>
        ${secondButton}
      </div>
    </div>
  </article>`;
}
