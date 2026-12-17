// Marquee — Movie Explorer logic.
// Reads from the MOVIES array defined in movies.js.

const grid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const genreChips = document.getElementById("genreChips");
const sortSelect = document.getElementById("sortSelect");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("modal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalBlurb = document.getElementById("modalBlurb");
const modalFacts = document.getElementById("modalFacts");

let activeGenre = "all";
let searchTerm = "";
let sortMode = "rating-desc";

init();

function init() {
  buildGenreChips();
  searchInput.addEventListener("input", handleSearch);
  genreChips.addEventListener("click", handleGenreClick);
  sortSelect.addEventListener("change", handleSortChange);
  modalBackdrop.addEventListener("click", closeModal);
  modalClose.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  render();
}

function buildGenreChips() {
  const genres = [...new Set(MOVIES.map((m) => m.genre))].sort();
  genres.forEach((genre) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = genre;
    btn.dataset.genre = genre;
    genreChips.appendChild(btn);
  });
}

function handleSearch(e) {
  searchTerm = e.target.value.trim().toLowerCase();
  render();
}

function handleGenreClick(e) {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  activeGenre = chip.dataset.genre;

  genreChips.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("is-active", c === chip);
  });

  render();
}

function handleSortChange(e) {
  sortMode = e.target.value;
  render();
}

function getFilteredMovies() {
  let list = MOVIES.filter((m) => {
    const matchesGenre = activeGenre === "all" || m.genre === activeGenre;
    const haystack = `${m.title} ${m.director}`.toLowerCase();
    const matchesSearch = !searchTerm || haystack.includes(searchTerm);
    return matchesGenre && matchesSearch;
  });

  const sorters = {
    "rating-desc": (a, b) => b.rating - a.rating,
    "year-desc": (a, b) => b.year - a.year,
    "year-asc": (a, b) => a.year - b.year,
    "title-asc": (a, b) => a.title.localeCompare(b.title),
  };
  list.sort(sorters[sortMode]);

  return list;
}

function render() {
  const filtered = getFilteredMovies();

  grid.innerHTML = filtered.map(renderCard).join("");
  emptyState.hidden = filtered.length > 0;

  resultsCount.textContent =
    filtered.length === MOVIES.length
      ? `Showing all ${MOVIES.length} films`
      : `${filtered.length} film${filtered.length === 1 ? "" : "s"} found`;

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    });
  });
}

function renderCard(movie) {
  const style = GENRE_STYLES[movie.genre] || { from: "#222", to: "#444", icon: "🎬" };
  const posterBg = `linear-gradient(160deg, ${style.from}, ${style.to})`;

  return `
    <article class="card" data-id="${movie.id}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(movie.title)}">
      <div class="card__poster" style="background: ${posterBg};">
        <span aria-hidden="true">${style.icon}</span>
        <span class="card__rating">★ ${movie.rating.toFixed(1)}</span>
      </div>
      <div class="card__perf"></div>
      <div class="card__body">
        <h3 class="card__title">${escapeHtml(movie.title)}</h3>
        <p class="card__meta">${movie.year} · ${movie.runtime} min</p>
        <span class="card__genre-tag">${escapeHtml(movie.genre)}</span>
      </div>
    </article>
  `;
}

function openModal(id) {
  const movie = MOVIES.find((m) => m.id === id);
  if (!movie) return;

  const style = GENRE_STYLES[movie.genre] || { from: "#222", to: "#444", icon: "🎬" };
  modalPoster.style.background = `linear-gradient(160deg, ${style.from}, ${style.to})`;
  modalPoster.innerHTML = `<span aria-hidden="true">${style.icon}</span>`;

  modalMeta.textContent = `${movie.genre} · ${movie.year}`;
  modalTitle.textContent = movie.title;
  modalBlurb.textContent = movie.blurb;
  modalFacts.innerHTML = `
    <span>Directed by ${escapeHtml(movie.director)}</span>
    <span>${movie.runtime} min</span>
    <span>★ ${movie.rating.toFixed(1)} / 10</span>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
