/*********************************
 * INTELLIGENT SEARCH (FUSE.JS)
 *********************************/

/* ===============================
   1️⃣ SEARCH DATA
================================ */

const searchData = [
  {
    id: 1,
    title: "Basic Health Checkup",
    category: "Test",
    reportTime: "6 hours",
    price: 350,
    oldPrice: 420,
    description: "Complete blood examination & basic diagnostics",
    keywords: ["cbc", "blood test", "health check"],
    url: "view-all.html#package1"
  },
  {
    id: 2,
    title: "Master Health Checkup",
    category: "Test",
    reportTime: "6 hours",
    price: 1850,
    oldPrice: 2600,
    description: "Advanced diagnostics with 80+ parameters",
    keywords: ["full body", "advanced blood test"],
    url: "view-all.html#package2"
  },
  {
    id: 3,
    title: "MRI Scan",
    category: "Scan",
    reportTime: "Same day",
    price: 4299,
    oldPrice: 6233,
    description: "High-resolution imaging for brain & spine",
    keywords: ["mri", "brain scan"],
    url: "viewallscan.html#package1"
  },
  {
    id: 4,
    title: "CT Scan",
    category: "Scan",
    reportTime: "Same day",
    price: 2999,
    oldPrice: 4500,
    description: "Detailed body scan using CT technology",
    keywords: ["ct scan", "body scan"],
    url: "viewallscan.html#package2"
  }
];

/* ===============================
   2️⃣ INITIALIZE FUSE
================================ */

const fuse = new Fuse(searchData, {
  keys: [
    { name: "title", weight: 0.6 },
    { name: "keywords", weight: 0.3 },
    { name: "category", weight: 0.1 }
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2
});

/* ===============================
   3️⃣ GET ELEMENTS
================================ */

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

/* ===============================
   4️⃣ SAFETY CHECK
================================ */

if (searchInput && searchResults) {

  /* ===============================
     LIVE SEARCH
  ================================ */

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();

    if (query.length < 2) {
      searchResults.style.display = "none";
      searchResults.innerHTML = "";
      return;
    }

    const results = fuse.search(query);
    searchResults.innerHTML = "";

    results.slice(0, 6).forEach(result => {
      const item = result.item;

      const div = document.createElement("div");
      div.className = "result-card";

      div.innerHTML = `
        <div class="result-main">

          <div class="result-info">
            <h4>${item.title}</h4>

            <div class="meta">
              🕒 Reports within <b>${item.reportTime}</b>
            </div>

            <p class="aka">
              ${item.description}
            </p>

            <a href="${item.url}" class="view-details">
              View Details →
            </a>
          </div>

          <div class="result-action">
            <div class="price">
              <del>₹${item.oldPrice}</del>
              <span>₹${item.price}</span>
            </div>

            <button class="add-btn" data-id="${item.id}">
              + Add
            </button>
          </div>

        </div>
      `;

      searchResults.appendChild(div);
    });

    searchResults.style.display = results.length ? "block" : "none";
  });

  /* ===============================
     CLOSE ON OUTSIDE CLICK
  ================================ */

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      searchResults.style.display = "none";
    }
  });
}

/* ===============================
   5️⃣ ADD TO CART LOGIC
================================ */

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    e.stopPropagation();

    const id = e.target.dataset.id;
    addToCart(id);
  }
});

function addToCart(id) {
  const item = searchData.find(i => i.id == id);

  if (!item) return;

  console.log("Added to cart:", item.title);

  // Example: localStorage cart (optional)
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
}
