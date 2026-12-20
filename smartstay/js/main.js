/* =====================================================================
   main.js – behaviour used on every page
   1. Mobile menu
   2. Show "Dashboard" button when a student is logged in
   3. Home page search bar
   4. Featured rooms on the home page
   5. Contact form
   6. Login and Register forms
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initAuthButtons();
  initHomeSearch();
  initFeaturedRooms();
  initContactForm();
  initLoginForm();
  initRegisterForm();
});

/* 1. Mobile menu – the "Menu" button opens / closes the navigation */
function initMobileMenu() {
  const header = document.querySelector(".site-header");
  const button = document.querySelector(".menu-toggle");
  if (!button) return;
  button.addEventListener("click", () => {
    const isOpen = header.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
  });
}

/* 2. If someone is logged in, replace Login/Register with Dashboard */
function initAuthButtons() {
  const auth = document.querySelector(".auth");
  if (auth && store.get("ss_user", null)) {
    auth.innerHTML = '<a class="btn-register" href="dashboard.html">My Dashboard</a>';
  }
}

/* 3. Home search bar → sends the choices to the Accommodation page */
function initHomeSearch() {
  const form = document.getElementById("homeSearch");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (form.location.value.trim()) params.set("q", form.location.value.trim());
    if (form.price.value)           params.set("max", form.price.value);
    if (form.roomtype.value)        params.set("type", form.roomtype.value);
    location.href = "accommodation.html" + (params.toString() ? "?" + params : "");
  });
}

/* 4. Featured rooms (first three listings) on the home page */
function initFeaturedRooms() {
  const box = document.getElementById("featuredRooms");
  if (box) box.innerHTML = LISTINGS.slice(0, 3).map(room => roomCard(room)).join("");
}

/* 5. Contact form – checks the fields, then saves the enquiry */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = document.getElementById("contactMsg");
    if (!validate(form)) { message.classList.remove("show"); return; }

    const enquiries = store.get("ss_enquiries", []);
    enquiries.unshift({
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
      date: new Date().toLocaleDateString()
    });
    store.set("ss_enquiries", enquiries);

    form.reset();
    message.textContent = "Thank you! Your message has been sent. We will reply within 1–2 working days.";
    message.classList.add("show");
  });
}

/* Small helper to show a message under the login / register form */
function showAuthMessage(text) {
  const box = document.getElementById("authMsg");
  box.textContent = text;
  box.classList.add("show");
}

/* 6a. Register – create an account and go to the dashboard */
function initRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validate(form)) return;

    const users = store.get("ss_users", []);
    const email = form.email.value.trim().toLowerCase();
    if (users.some(u => u.email === email)) {
      showAuthMessage("That email is already registered. Please log in.");
      return;
    }
    const user = { name: form.fullname.value.trim(), email, password: form.password.value, school: form.school.value.trim() };
    users.push(user);
    store.set("ss_users", users);
    store.set("ss_user", { name: user.name, email: user.email, school: user.school }); // "logged in"
    location.href = "dashboard.html";
  });
}

/* 6b. Login – check email + password, then go to the dashboard */
function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validate(form)) return;

    const users = store.get("ss_users", []);
    const email = form.email.value.trim().toLowerCase();
    const user = users.find(u => u.email === email && u.password === form.password.value);
    if (!user) {
      showAuthMessage("Wrong email or password. If you are new, please register first.");
      return;
    }
    store.set("ss_user", { name: user.name, email: user.email, school: user.school });
    location.href = "dashboard.html";
  });
}
