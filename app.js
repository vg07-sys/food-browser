const API_URL = "http://localhost:5000/foods";

const foodGrid = document.getElementById("food-grid");
const searchInput = document.getElementById("search-input");
const statusEl = document.getElementById("status");
const resultsCountEl = document.getElementById("results-count");

let allFoods = [];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showStatus(type, message) {
  statusEl.className = `status status--${type}`;
  statusEl.innerHTML = message;
  statusEl.hidden = false;
}

function hideStatus() {
  statusEl.hidden = true;
  statusEl.innerHTML = "";
}

function createFoodCard(food) {
  const name = escapeHtml(food.name ?? "Unnamed dish");
  const category = escapeHtml(food.category ?? "Uncategorized");
  const image = escapeHtml(food.image ?? "");
  const alt = escapeHtml(food.name ?? "Food item");

  const card = document.createElement("article");
  card.className = "food-card";
  card.innerHTML = `
    <div class="food-card__image-wrap">
      <img
        class="food-card__image"
        src="${image}"
        alt="${alt}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'"
      />
    </div>
    <div class="food-card__body">
      <span class="food-card__category">${category}</span>
      <h2 class="food-card__name">${name}</h2>
    </div>
  `;

  return card;
}

function renderFoods(foods) {
  foodGrid.innerHTML = "";

  if (foods.length === 0) {
    resultsCountEl.hidden = true;
    showStatus(
      "empty",
      "No foods match your search. Try a different name or category."
    );
    return;
  }

  hideStatus();
  resultsCountEl.hidden = false;
  resultsCountEl.textContent =
    foods.length === 1
      ? "Showing 1 dish"
      : `Showing ${foods.length} dishes`;

  const fragment = document.createDocumentFragment();
  foods.forEach((food) => fragment.appendChild(createFoodCard(food)));
  foodGrid.appendChild(fragment);
}

function filterFoods(query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    renderFoods(allFoods);
    return;
  }

  const filtered = allFoods.filter((food) => {
    const name = String(food.name ?? "").toLowerCase();
    const category = String(food.category ?? "").toLowerCase();
    return name.includes(normalizedQuery) || category.includes(normalizedQuery);
  });

  renderFoods(filtered);
}

async function fetchFoods() {
  showStatus(
    "loading",
    '<span class="spinner" aria-hidden="true"></span><span>Loading delicious dishes...</span>'
  );
  resultsCountEl.hidden = true;
  foodGrid.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("API did not return an array of foods");
    }

    allFoods = data;
    renderFoods(allFoods);
  } catch (error) {
    resultsCountEl.hidden = true;
    showStatus(
      "error",
      `Could not load foods. Make sure the backend is running at <strong>${API_URL}</strong>.<br><small>${escapeHtml(error.message)}</small>`
    );
  }
}

searchInput.addEventListener("input", (event) => {
  filterFoods(event.target.value);
});

fetchFoods();
