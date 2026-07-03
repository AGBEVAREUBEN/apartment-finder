/* ============================================================
   YabaSpace — shared front-end logic
   ============================================================ */

function formatNaira(n) {
  return "₦" + Number(n).toLocaleString("en-NG");
}

function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function initNavToggle() {
  const btn = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => links.classList.toggle("open"));
  }
}

function renderAuthArea() {
  const slot = document.getElementById("nav-auth-slot");
  if (!slot) return;
  const session = getSession();
  if (session) {
    const initials = session.name.split(" ").map(s => s[0]).slice(0, 2).join("");
    const dashHref = session.role === "student" ? "dashboard-student.html"
      : session.role === "landlord" ? "dashboard-landlord.html" : "dashboard-admin.html";
    slot.innerHTML = `
      <a href="${dashHref}" class="user-pill">
        <span class="avatar">${initials}</span> ${session.name.split(" ")[0]}
      </a>
      <button class="btn btn-ghost btn-sm" id="logout-btn">Log out</button>
    `;
    document.getElementById("logout-btn").addEventListener("click", () => {
      clearSession();
      toast("You've been logged out.");
      setTimeout(() => location.href = "index.html", 600);
    });
  } else {
    slot.innerHTML = `
      <a href="login.html" class="btn btn-ghost btn-sm">Log in</a>
      <a href="register.html" class="btn btn-primary btn-sm">Get started</a>
    `;
  }
}

function requireRole(role) {
  const session = getSession();
  if (!session || session.role !== role) {
    location.href = "login.html?redirect=" + encodeURIComponent(location.pathname.split("/").pop());
    return null;
  }
  return session;
}

/* ---------- Favourites ---------- */
function isFavourite(id) {
  return getFavourites().includes(id);
}
function toggleFavourite(id, btnEl) {
  const session = getSession();
  if (!session) {
    toast("Log in as a student to save favourites.");
    return;
  }
  let favs = getFavourites();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
    if (btnEl) btnEl.classList.remove("active");
    toast("Removed from favourites.");
  } else {
    favs.push(id);
    if (btnEl) btnEl.classList.add("active");
    toast("Saved to favourites.");
  }
  saveFavourites(favs);
}

/* ---------- Apartment card renderer ---------- */
function apartmentCard(apt) {
  const fav = isFavourite(apt.id) ? "active" : "";
  const heart = isFavourite(apt.id) ? "♥" : "♡";
  const statusChip = apt.status === "occupied" ? `<span class="chip occupied">Occupied</span>` : "";
  const verifiedChip = apt.verified ? `<span class="chip verified">✓ Verified</span>` : `<span class="chip">Unverified</span>`;
  return `
    <div class="apt-card" data-id="${apt.id}">
      <div class="apt-media">
        <img src="${apt.images[0]}" alt="${apt.title}" loading="lazy">
        <div class="apt-badges">
          <div style="display:flex; gap:6px;">${verifiedChip}${statusChip}</div>
          <button class="fav-btn ${fav}" onclick="event.preventDefault(); toggleFavourite('${apt.id}', this)">${heart}</button>
        </div>
      </div>
      <div class="apt-body">
        <a href="apartment.html?id=${apt.id}">
          <div class="apt-price">${formatNaira(apt.rent)} <span>/ year</span></div>
          <h3 class="apt-title">${apt.title}</h3>
        </a>
        <div class="apt-meta">📍 ${apt.community} &middot; ${apt.rooms} room${apt.rooms > 1 ? "s" : ""} &middot; ${apt.bathrooms} bath</div>
        <span class="distance-pill" style="width:fit-content;">
          <span class="line"></span> ${apt.walkMin} min walk to campus
        </span>
        <div class="apt-tags">
          ${apt.amenities.slice(0, 3).map(a => `<span class="tag-pill">${a}</span>`).join("")}
        </div>
        <div class="apt-foot">
          <span class="rating">★ ${apt.rating} <small>(${apt.reviews})</small></span>
          <a href="apartment.html?id=${apt.id}" class="btn btn-ghost btn-sm">View details</a>
        </div>
      </div>
    </div>
  `;
}

function renderCardGrid(containerEl, apartments, emptyMsg) {
  if (!apartments.length) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>No apartments match those filters</h3>
        <p>${emptyMsg || "Try widening your budget range or removing a filter."}</p>
      </div>`;
    return;
  }
  containerEl.innerHTML = apartments.map(apartmentCard).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  renderAuthArea();
  // highlight active nav link
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
});
