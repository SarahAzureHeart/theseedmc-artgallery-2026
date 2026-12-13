
// ===== MAPART COLLECTIONS =====
const maparts = [
  ...aftonyeager,
  ...agentpsyduck007,
  ...bunnypoop1330,
  ...buttergum3662,
  ...c0rr0sivep33,
  ...dionysus27,
  ...justtobesure,
  ...lavishlemons,
  ...lean9680,
  ...legoewok,
  ...pinkphyriz,
  ...ringo1216,
  ...sarahazureheart,
  ...squidwarrior25,
  ...stained__glass,
  ...stanmanent,
  ...steven_art_,
  ...stillnotlydia,
  ...susth,
  ...thor_jacob9999,
  ...turbo_king,
  ...whenrat2
];

// ==========================
// CATEGORY GROUPS
// ==========================

const categoryGroups = {
  "Animals": [
    "Bunny",
    "Cat",
    "Deer",
    "Duck",
    "Frog",
    "Moose",
    "Insects",
    "Toad",
    "Wolf"
  ],

  "Anime": [
    "Attack on Titan",
    "Hatsune Miku",
    "Jujutsu Kaisen",
    "Kiki's Delivery Service",
    "My Neighbor Totoro",
    "Pokemon",
    "Ponyo",
    "Porco Rosso",
    "Studio Ghibli",
    "The Secret World of Arrietty",
    "Tokyo Ghoul"
  ],

  "Cartoon": [
    "Avatar",
    "My Little Pony",
    "Transformers"
  ],

  "Games": [
    "Fortnite",
    "FNAF",
    "League of Legends",
    "Minecraft",
    "Warframe"
  ],

  "Genre": [
    "Fantasy",
    "Horror",
    "Music",
    "Nature",
    "Ocean"
  ],

  "Food & Drinks": [
    "Bakery",
    "Drinks"
  ],

  "Movies": [
    "Batman",
    "Star Wars"
  ],

  "Misc": [
    "Art",
    "Crates",
    "Fishing",
    "Illusions",
    "Mythology",
    "Signs"
  ]
};

// ==========================
// DOM
// ==========================

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("search");
const sizeFilter = document.getElementById("sizeFilter");
const artistFilter = document.getElementById("artistFilter");
const warpFilter = document.getElementById("warpFilter");
const sortSelect = document.getElementById("sort");
const bgFilter = document.getElementById("bgFilter");
const resetBtn = document.getElementById("reset");
const categoryFilters = document.getElementById("categoryFilters");
const mapartCount = document.getElementById("mapartCount");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

// ===== NEW BADGE =====

function markNewMaparts() {
  const today = new Date();

  maparts.forEach(a => {
    if (!a.dateAdded) return;

    const diff = (today - new Date(a.dateAdded)) / (1000 * 60 * 60 * 24);
    a.newest = diff <= 7;
  });
}

// ==========================
// FILTER SETUP
// ==========================

function populateFilters() {
  const artists = [...new Set(maparts.map(a => a.artist))];
  const warps = [...new Set(maparts.map(a => a.warp))];

  const categories = [
    ...new Set(maparts.flatMap(a => a.categories || []))
  ];

  // Artist filter
  artists.forEach(a => {
    const opt = document.createElement("option");
    opt.value = a;
    opt.textContent = a;
    artistFilter.appendChild(opt);
  });

  // Warp filter
  warps.forEach(w => {
    const opt = document.createElement("option");
    opt.value = w;
    opt.textContent = w;
    warpFilter.appendChild(opt);
  });

  // ===== CATEGORY SIDEBAR =====

  categoryFilters.innerHTML = "";

  const assignedCategories = new Set();

  Object.entries(categoryGroups).forEach(([groupName, subcategories]) => {
    const availableCategories = subcategories.filter(category =>
      categories.includes(category)
    );

    availableCategories.forEach(category => {
      assignedCategories.add(category);
    });

    // Don't display empty groups
    if (availableCategories.length === 0) return;

    const group = document.createElement("div");
    group.className = "category-group";

    const heading = document.createElement("button");
    heading.className = "category-group-toggle";
    heading.type = "button";
    heading.setAttribute("aria-expanded", "false");

    const arrow = document.createElement("span");
    arrow.className = "category-arrow";
    arrow.textContent = "▶";

    const title = document.createElement("span");
    title.className = "category-group-title";
    title.textContent = groupName;

    const count = document.createElement("span");
    count.className = "category-group-count";
    count.textContent = availableCategories.length;

    heading.append(arrow, title, count);

    const subcategoryList = document.createElement("div");
    subcategoryList.className = "subcategory-list";
    subcategoryList.hidden = true;

    heading.onclick = () => {
      const isExpanded = heading.getAttribute("aria-expanded") === "true";

      heading.setAttribute("aria-expanded", String(!isExpanded));
      subcategoryList.hidden = isExpanded;
      group.classList.toggle("expanded", !isExpanded);
    };

    availableCategories.forEach(category => {
      const chip = document.createElement("div");
      chip.className = "chip";
      chip.textContent = category;
      chip.setAttribute("role", "button");
      chip.setAttribute("tabindex", "0");
      chip.setAttribute("aria-pressed", "false");

      const toggleCategory = () => {
        chip.classList.toggle("active");

        chip.setAttribute(
          "aria-pressed",
          String(chip.classList.contains("active"))
        );

        filterGallery();
      };

      chip.onclick = toggleCategory;

      chip.onkeydown = event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleCategory();
        }
      };

      subcategoryList.appendChild(chip);
    });

    group.append(heading, subcategoryList);
    categoryFilters.appendChild(group);
  });

  // ===== UNASSIGNED CATEGORIES =====

  const otherCategories = categories
    .filter(category => !assignedCategories.has(category))
    .sort();

  if (otherCategories.length > 0) {
    const group = document.createElement("div");
    group.className = "category-group";

    const heading = document.createElement("button");
    heading.className = "category-group-toggle";
    heading.type = "button";
    heading.setAttribute("aria-expanded", "false");

    const arrow = document.createElement("span");
    arrow.className = "category-arrow";
    arrow.textContent = "▶";

    const title = document.createElement("span");
    title.className = "category-group-title";
    title.textContent = "Other";

    const count = document.createElement("span");
    count.className = "category-group-count";
    count.textContent = otherCategories.length;

    heading.append(arrow, title, count);

    const subcategoryList = document.createElement("div");
    subcategoryList.className = "subcategory-list";
    subcategoryList.hidden = true;

    heading.onclick = () => {
      const isExpanded = heading.getAttribute("aria-expanded") === "true";

      heading.setAttribute("aria-expanded", String(!isExpanded));
      subcategoryList.hidden = isExpanded;
      group.classList.toggle("expanded", !isExpanded);
    };

    otherCategories.forEach(category => {
      const chip = document.createElement("div");
      chip.className = "chip";
      chip.textContent = category;
      chip.setAttribute("role", "button");
      chip.setAttribute("tabindex", "0");
      chip.setAttribute("aria-pressed", "false");

      const toggleCategory = () => {
        chip.classList.toggle("active");

        chip.setAttribute(
          "aria-pressed",
          String(chip.classList.contains("active"))
        );

        filterGallery();
      };

      chip.onclick = toggleCategory;

      chip.onkeydown = event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleCategory();
        }
      };

      subcategoryList.appendChild(chip);
    });

    group.append(heading, subcategoryList);
    categoryFilters.appendChild(group);
  }
}

// ==========================
// RENDER
// ==========================

function renderGallery(list) {
  gallery.innerHTML = "";

  if (!list.length) {
    gallery.innerHTML = "<p>No mapart found.</p>";
  }

  list.forEach(art => {
    const card = document.createElement("div");
    card.className = "card";

    const status = art.status || "active";

    const transparencyLabel = art.transparent
      ? "Transparent"
      : "Not transparent";

    card.innerHTML = `
      <img src="${art.image}">
      <div class="card-content">
        <h3>${art.title}</h3>
        <p><strong>Artist:</strong> ${art.artist}</p>
        <p>
          <strong>Warp:</strong>
          <code>${art.warp}</code>
          ${status === "expired" ? "<span style='color:red;'> (expired)</span>" : ""}
        </p>
        <p><strong>Size:</strong> ${art.size}</p>
        <p><strong>Background:</strong> ${transparencyLabel}</p>
        <p><strong>Category:</strong> ${(art.categories || []).join(", ")}</p>
      </div>
    `;

    // Lightbox
    card.querySelector("img").onclick = () => {
      lightboxImg.src = art.image;
      lightbox.classList.add("show");
    };

    // Expired badge
    if (status === "expired") {
      const badge = document.createElement("div");
      badge.className = "badge";
      badge.textContent = "Expired";
      badge.style.background = "#ff4d4d";
      card.appendChild(badge);
    }

    // New badge
    if (art.newest) {
      const badge = document.createElement("div");
      badge.className = "badge";
      badge.textContent = "New!";
      card.appendChild(badge);
    }

    gallery.appendChild(card);
  });

  mapartCount.textContent =
    `Showing ${list.length} of ${maparts.length} maparts`;
}

// ==========================
// FILTER
// ==========================

function filterGallery() {
  const s = searchInput.value.toLowerCase();
  const size = sizeFilter.value;
  const artist = artistFilter.value;
  const warp = warpFilter.value;
  const sort = sortSelect.value;
  const bg = bgFilter.value;

  const selectedCategories = [
    ...categoryFilters.querySelectorAll(".chip.active")
  ].map(c => c.textContent);

  let filtered = maparts.filter(a =>
    (
      a.title.toLowerCase().includes(s) ||
      a.artist.toLowerCase().includes(s) ||
      a.warp.toLowerCase().includes(s)
    ) &&
    (!size || a.size === size) &&
    (!artist || a.artist === artist) &&
    (!warp || a.warp === warp) &&
    (
      selectedCategories.length === 0 ||
      selectedCategories.some(cat => (a.categories || []).includes(cat))
    ) &&
    (
      !bg ||
      (bg === "transparent" && a.transparent) ||
      (bg === "solid" && !a.transparent)
    )
  );

  if (sort === "az") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sort === "size") {
    filtered.sort((a, b) => a.size.localeCompare(b.size));
  }

  if (sort === "newest") {
    filtered.reverse();
  }

  renderGallery(filtered);
}

// ==========================
// RESET
// ==========================

resetBtn.onclick = () => {
  categoryFilters.querySelectorAll(".chip").forEach(chip => {
    chip.classList.remove("active");
    chip.setAttribute("aria-pressed", "false");
  });

  searchInput.value = "";
  sizeFilter.value = "";
  artistFilter.value = "";
  warpFilter.value = "";
  sortSelect.value = "";
  bgFilter.value = "";

  renderGallery(maparts);
};

// ==========================
// EVENTS
// ==========================

searchInput.oninput = filterGallery;
sizeFilter.onchange = filterGallery;
artistFilter.onchange = filterGallery;
warpFilter.onchange = filterGallery;
sortSelect.onchange = filterGallery;
bgFilter.onchange = filterGallery;

// ==========================
// INIT
// ==========================

markNewMaparts();
populateFilters();
renderGallery(maparts);

// ==========================
// LIGHTBOX
// ==========================

lightbox.onclick = () => lightbox.classList.remove("show");

// ==========================
// LIGHT / DARK MODE
// ==========================

const themeToggle = document.getElementById("themeToggle");

let currentTheme = localStorage.getItem("galleryTheme") || "light";

document.documentElement.setAttribute("data-theme", currentTheme);

function updateThemeButton() {
  themeToggle.textContent =
    currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

updateThemeButton();

themeToggle.onclick = () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", currentTheme);
  localStorage.setItem("galleryTheme", currentTheme);

  updateThemeButton();
};
