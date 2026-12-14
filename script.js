const searchForm = document.querySelector("#service-search");
const searchInput = document.querySelector("#search-input");
const serviceCards = [...document.querySelectorAll(".service-card")];
const noResults = document.querySelector("#no-results");
const searchStatus = document.querySelector("#search-status");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

function filterServices(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase("id");
  let visibleCount = 0;

  serviceCards.forEach((card) => {
    const searchableText = `${card.textContent} ${card.dataset.search}`.toLocaleLowerCase("id");
    const isMatch = !normalizedQuery || searchableText.includes(normalizedQuery);
    card.hidden = !isMatch;
    if (isMatch) visibleCount += 1;
  });

  noResults.hidden = visibleCount > 0;
  searchStatus.textContent = normalizedQuery
    ? `${visibleCount} layanan ditemukan untuk “${query.trim()}”.`
    : "";
}

searchInput.addEventListener("input", () => filterServices(searchInput.value));
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterServices(searchInput.value);
  document.querySelector("#service-grid").scrollIntoView({ behavior: "smooth", block: "center" });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu" : "Tutup menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    navLinks.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
