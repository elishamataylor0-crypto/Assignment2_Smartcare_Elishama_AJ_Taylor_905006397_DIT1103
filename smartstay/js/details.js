/* =====================================================================
   details.js – the Accommodation Details page
   The room is chosen by the web address:  details.html?id=3
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("detail");
  const id = Number(new URLSearchParams(location.search).get("id")) || 1;
  const room = LISTINGS.find(r => r.id === id) || LISTINGS[0];
  const isSaved = store.get("ss_saved", []).includes(room.id);

  document.title = `${room.type} – ${room.area} | SmartStay SL`;

  root.innerHTML = `
    <div class="gallery">
      <img class="main" id="mainImg" src="${room.gallery[0]}" alt="${room.type} in ${room.area}">
      <div class="thumbs">
        ${room.gallery.map((src, i) =>
          `<button class="${i === 0 ? "on" : ""}" data-src="${src}" aria-label="Photo ${i + 1}"><img src="${src}" alt=""></button>`
        ).join("")}
      </div>
    </div>

    <div class="detail-info">
      <h1>${room.type}</h1>
      <p class="where">${room.area}</p>
      <p class="big-price">${money(room.price)} <small style="font-size:1rem;font-weight:500">/ month</small></p>
      <ul class="tags">${room.facilities.map(f => `<li>${f}</li>`).join("")}</ul>

      <h2>Description</h2>
      <p>${room.desc}</p>

      <h2>Details</h2>
      <dl>
        <dt>Room type</dt><dd>${room.type}</dd>
        <dt>Distance to campus</dt><dd>${room.distance} km</dd>
        <dt>Provider</dt><dd>${room.landlord}</dd>
        <dt>Phone</dt><dd>${room.phone}</dd>
      </dl>

      <div class="detail-actions">
        <a class="btn btn-black" href="contact.html">Contact provider</a>
        <button class="btn" id="saveBtn">${isSaved ? "Saved ✓" : "Save room"}</button>
      </div>
    </div>`;

  /* Click a small photo → show it big */
  root.querySelectorAll(".thumbs button").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("mainImg").src = button.dataset.src;
      root.querySelectorAll(".thumbs button").forEach(b => b.classList.remove("on"));
      button.classList.add("on");
    });
  });

  /* Save button (uses the same helper as the room cards) */
  document.getElementById("saveBtn").addEventListener("click", event => {
    toggleSave(room.id, event.target);
    if (event.target.textContent === "Save") event.target.textContent = "Save room";
  });
});
