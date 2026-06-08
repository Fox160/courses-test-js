import {
  CATEGORIES,
  CATEGORY_LABELS,
  COURSES,
  INITIAL_VISIBLE_COUNT,
} from "./data.js";

const state = {
  activeCategory: "all",
  searchQuery: "",
  visibleCount: INITIAL_VISIBLE_COUNT,
};

const elements = {
  tabsList: document.querySelector(".tabs__list"),
  searchForm: document.querySelector(".search"),
  searchInput: document.querySelector(".search__input"),
  searchClear: document.querySelector(".search__clear"),
  coursesContainer: document.querySelector(".courses"),
  loadMoreButton: document.querySelector(".load-more__button"),
  loadMoreSection: document.querySelector(".load-more"),
};

function getCategoryCount(categoryId) {
  if (categoryId === "all") {
    return COURSES.length;
  }

  return COURSES.filter((course) => course.category === categoryId).length;
}

function renderTabs() {
  elements.tabsList.innerHTML = CATEGORIES.map((category) => {
    const isActive = category.id === state.activeCategory;
    const count = getCategoryCount(category.id);

    return `
      <li class="tabs__item">
        <button
          class="tab${isActive ? " tab--active" : ""}"
          type="button"
          data-category="${category.id}"
          aria-pressed="${isActive}"
        >
          <span class="tab__label">
            ${category.label}<sup class="tab__count">${count}</sup>
          </span>
        </button>
      </li>
    `;
  }).join("");
}

function getFilteredCourses() {
  return COURSES.filter((course) => {
    if (
      state.activeCategory !== "all" &&
      course.category !== state.activeCategory
    ) {
      return false;
    }

    return (
      !state.searchQuery ||
      course.title.toLowerCase().includes(state.searchQuery)
    );
  });
}

function cardHTML(course) {
  return `
    <article class="course-card" data-id="${course.id}" data-category="${course.category}">
      <img
        class="course-card__image"
        src="${course.image}"
        alt="${course.title}"
        width="390"
        height="240"
        loading="lazy"
      >
      <div class="course-card__body">
        <span class="course-card__badge course-card__badge--${course.category}">${CATEGORY_LABELS[course.category]}</span>
        <h3 class="course-card__title">${course.title}</h3>
        <div class="course-card__footer">
          <span class="course-card__price">$${course.price}</span>
          <span class="course-card__divider" aria-hidden="true"></span>
          <span class="course-card__author">by ${course.author}</span>
        </div>
      </div>
    </article>
  `;
}

function renderCourses() {
  const filteredCourses = getFilteredCourses();

  if (!filteredCourses.length) {
    elements.coursesContainer.innerHTML = `
      <p class="courses__empty">No courses found</p>
    `;
    updateLoadMore(0);
    return;
  }

  const shown = filteredCourses.slice(0, state.visibleCount);

  elements.coursesContainer.innerHTML = `
    <div class="courses__grid">${shown.map(cardHTML).join("")}</div>
  `;

  updateLoadMore(filteredCourses.length);
}

function updateLoadMore(total) {
  const canLoadMore =
    state.visibleCount < total &&
    !state.searchQuery &&
    state.activeCategory === "all";

  elements.loadMoreSection.classList.toggle("load-more--hidden", !canLoadMore);
  elements.loadMoreButton.disabled = !canLoadMore;
}

function setCategory(categoryId) {
  state.activeCategory = categoryId;
  state.visibleCount =
    categoryId === "all" ? INITIAL_VISIBLE_COUNT : COURSES.length;
  renderTabs();
  renderCourses();
}

function handleSearch(value) {
  state.searchQuery = value.trim().toLowerCase();
  state.visibleCount = state.searchQuery
    ? COURSES.length
    : INITIAL_VISIBLE_COUNT;
  elements.searchClear.hidden = !value;
  renderCourses();
}

function handleLoadMore() {
  state.visibleCount = COURSES.length;
  renderCourses();
}

elements.tabsList.addEventListener("click", (event) => {
  const tab = event.target.closest(".tab");
  if (tab) setCategory(tab.dataset.category);
});

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

elements.searchInput.addEventListener("input", (event) => {
  handleSearch(event.target.value);
});

elements.searchClear.addEventListener("click", () => {
  elements.searchInput.value = "";
  handleSearch("");
  elements.searchInput.focus();
});

elements.loadMoreButton.addEventListener("click", handleLoadMore);

renderTabs();
renderCourses();
