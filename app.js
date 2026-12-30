/*
  Play It The Fairway — Version 2
  This file currently uses local sample data.
  Later, we will replace the sample array with a real database/API.
*/

const courses = [
  {
    id: 1,
    name: "Pine Hollow Golf Club",
    location: "Clayton, NC",
    distanceMiles: 22,
    rating: 4.6,
    reviewCount: 328,
    type: "Public · 18 holes",
    features: ["Driving range", "Practice green"],
    teeTimes: [
      { id: "ph-740", time: "7:40 AM", price: 52, spacingMinutes: 8, preference: "Relaxed", openSpots: 2 },
      { id: "ph-912", time: "9:12 AM", price: 64, spacingMinutes: 10, preference: "Social", openSpots: 1 },
      { id: "ph-124", time: "1:24 PM", price: 46, spacingMinutes: 8, preference: "Focused", openSpots: 3 }
    ]
  },
  {
    id: 2,
    name: "River Ridge Golf Course",
    location: "Raleigh, NC",
    distanceMiles: 8,
    rating: 4.4,
    reviewCount: 512,
    type: "Public · 18 holes",
    features: ["Driving range", "Walking friendly"],
    teeTimes: [
      { id: "rr-816", time: "8:16 AM", price: 58, spacingMinutes: 10, preference: "Social", openSpots: 2 },
      { id: "rr-1032", time: "10:32 AM", price: 68, spacingMinutes: 8, preference: "Focused", openSpots: 1 },
      { id: "rr-204", time: "2:04 PM", price: 44, spacingMinutes: 12, preference: "Relaxed", openSpots: 4 }
    ]
  },
  {
    id: 3,
    name: "Meadowlands Golf Club",
    location: "Wendell, NC",
    distanceMiles: 20,
    rating: 4.7,
    reviewCount: 204,
    type: "Semi-private · 18 holes",
    features: ["Practice green", "Walking friendly"],
    teeTimes: [
      { id: "ml-752", time: "7:52 AM", price: 72, spacingMinutes: 10, preference: "Focused", openSpots: 2 },
      { id: "ml-1120", time: "11:20 AM", price: 61, spacingMinutes: 10, preference: "Relaxed", openSpots: 2 },
      { id: "ml-240", time: "2:40 PM", price: 49, spacingMinutes: 12, preference: "Social", openSpots: 3 }
    ]
  },
  {
    id: 4,
    name: "The Oaks at Southpoint",
    location: "Durham, NC",
    distanceMiles: 27,
    rating: 4.2,
    reviewCount: 176,
    type: "Public · 18 holes",
    features: ["Driving range"],
    teeTimes: [
      { id: "os-840", time: "8:40 AM", price: 49, spacingMinutes: 8, preference: "Social", openSpots: 1 },
      { id: "os-1216", time: "12:16 PM", price: 55, spacingMinutes: 10, preference: "Relaxed", openSpots: 2 },
      { id: "os-320", time: "3:20 PM", price: 35, spacingMinutes: 12, preference: "Focused", openSpots: 4 }
    ]
  }
];

const supportedAreas = [
  ...new Set(courses.map(course => course.location))
];

const elements = {
  courseList: document.querySelector("#courseList"),
  resultCount: document.querySelector("#resultCount"),
  priceInput: document.querySelector("#priceInput"),
  radiusInput: document.querySelector("#radiusInput"),
  priceValue: document.querySelector("#priceValue"),
  sortInput: document.querySelector("#sortInput"),
  searchForm: document.querySelector("#searchForm"),
  toast: document.querySelector("#toast")
};

const searchState = { location: "Raleigh, NC", players: 0 };

function selectedValues(selector) {
  return [...document.querySelectorAll(`${selector}:checked`)].map(input => input.value);
}

function normalizeSearchText(Value) {
  return Value.trim().toLowerCase().replace(/\s+/g, " ");
}


function isSupportedAreaSearch() {
  const location = normalizeSearchText(searchState.location);

  return supportedAreas.some(area => {
    const normalizedArea = normalizeSearchText(area);
    const city = normalizedArea.split(",")[0];

    return location === city || location === normalizedArea;
  });
}

function filterCourses() {
  const selectedFeatures = selectedValues(".feature-filter");
  const selectedPreferences = selectedValues(".preference-filter");
  const maxPrice = Number(elements.priceInput.value);
  const maxDistance = Number(elements.radiusInput.value);
  const playerCount = searchState.players;
  const location = normalizeSearchText(searchState.location);
  const isSupportedArea = isSupportedAreaSearch();
  const isCourseSearch = location !== "" && courses.some(course => normalizeSearchText(course.name).includes(location));

  let results = courses.map(course => ({
    ...course,
    teeTimes: course.teeTimes.filter(teeTime =>
      teeTime.price <= maxPrice &&
      teeTime.openSpots >= playerCount &&
      (selectedPreferences.length === 0 || selectedPreferences.includes(teeTime.preference))
    )
  })).filter(course =>
  (isCourseSearch ? normalizeSearchText(course.name).includes(location) : isSupportedArea && (
      normalizeSearchText(course.location) === location ||
      normalizeSearchText(course.location).split(",") [0] === location
  ) &&
  (location !== "raleigh" || course.distanceMiles <= maxDistance)) &&
    selectedFeatures.every(feature => course.features.includes(feature)) &&
    course.teeTimes.length > 0
  );

  const sortBy = elements.sortInput.value;
  if (sortBy === "price") {
    results.sort((a, b) => Math.min(...a.teeTimes.map(t => t.price)) - Math.min(...b.teeTimes.map(t => t.price)));
  } else if (sortBy === "rating") {
    results.sort((a, b) => b.rating - a.rating);
  }

  return results;
}

function createTeeTimeCard(teeTime, course) {
  const card = document.createElement("article");
  card.className = "tee-card";

  // Build the card with DOM methods rather than inserting user-entered text as HTML.
  const top = document.createElement("div");
  top.className = "tee-top";
  const time = document.createElement("span");
  time.className = "tee-time";
  time.textContent = teeTime.time;
  const price = document.createElement("span");
  price.className = "tee-price";
  price.innerHTML = `$${teeTime.price}<small> / player</small>`;
  top.append(time, price);

  const attributes = document.createElement("div");
  attributes.className = "tee-attributes";
  attributes.append(
    createAttribute("Course tee spacing", `${teeTime.spacingMinutes} minutes`, "Set by the course"),
    createAttribute("Group preference", teeTime.preference, "Golfer-selected")
  );

  const bottom = document.createElement("div");
  bottom.className = "tee-bottom";
  const spots = document.createElement("span");
  spots.className = "spots";
  spots.textContent = `${teeTime.openSpots} open player spot${teeTime.openSpots === 1 ? "" : "s"} (sample)`;
  const button = document.createElement("button");
  button.className = "select-time";
  button.type = "button";
  button.textContent = "Select time";
  button.addEventListener("click", () => showToast(`${teeTime.time} at ${course.name} selected. Booking is not connected yet.`));
  bottom.append(spots, button);

  card.append(top, attributes, bottom);
  return card;
}

function createAttribute(labelText, valueText, helperText) {
  const wrapper = document.createElement("div");
  wrapper.className = "attribute";
  const label = document.createElement("span");
  label.className = "attribute-label";
  label.textContent = labelText;
  const value = document.createElement("strong");
  value.textContent = valueText;
  const helper = document.createElement("small");
  helper.textContent = helperText;
  wrapper.append(label, value, helper);
  return wrapper;
}

function createCourseCard(course) {
  const article = document.createElement("article");
  article.className = "course-card";

  const header = document.createElement("div");
  header.className = "course-header";
  const art = document.createElement("div");
  art.className = "course-art";
  const artLabel = document.createElement("span");
  artLabel.textContent = `Golf · ${course.distanceMiles} miles away`;
  art.append(artLabel);

  const details = document.createElement("div");
  details.className = "course-details";
  const textBlock = document.createElement("div");
  const name = document.createElement("h3");
  name.textContent = course.name;
  const meta = document.createElement("p");
  meta.className = "course-meta";
  meta.textContent = `${course.location} · ${course.type}`;
  const chips = document.createElement("div");
  chips.className = "chips";
  course.features.forEach(feature => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = feature;
    chips.append(chip);
  });
  textBlock.append(name, meta, chips);

  const rating = document.createElement("div");
  rating.className = "rating";
  rating.innerHTML = `<span aria-hidden="true">★</span> ${course.rating} <small>(${course.reviewCount})</small>`;
  details.append(textBlock, rating);
  header.append(art, details);

  const teeSection = document.createElement("div");
  teeSection.className = "tee-times";
  const teeHeading = document.createElement("div");
  teeHeading.className = "tee-times-heading";
  const heading = document.createElement("strong");
  heading.textContent = "Tee-time options";
  const count = document.createElement("span");
  count.textContent = `${course.teeTimes.length} sample options`;
  teeHeading.append(heading, count);

  const grid = document.createElement("div");
  grid.className = "tee-grid";
  course.teeTimes.forEach(teeTime => grid.append(createTeeTimeCard(teeTime, course)));

  const note = document.createElement("p");
  note.className = "policy-note";
  note.textContent = "Tee spacing is the scheduled interval between groups. Group preference describes what golfers opt into. Neither guarantees round pace or duration; course pace-of-play policies still apply.";
  teeSection.append(teeHeading, grid, note);
  article.append(header, teeSection);
  return article;
}

function renderCourses() {
  const results = filterCourses();
  elements.courseList.replaceChildren();
  elements.resultCount.textContent = `${results.length} ${results.length === 1 ? "course" : "courses"} to explore`;

  if (results.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";

    if (!isSupportedAreaSearch()) {
      empty.textContent = "We couldn't recognize that search. Try a course name or Raleigh, NC.";
    } else {
      empty.textContent = "No courses match your current filters. Try adjusting your selections.";
    }
    
    elements.courseList.append(empty);
    return;
  }

  results.forEach(course => elements.courseList.append(createCourseCard(course)));
}

let toastTimer;
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2800);
}

elements.searchForm.addEventListener("submit", event => {
  event.preventDefault();

  searchState.location = normalizeSearchText(
    document.querySelector("#locationInput").value
  );

  searchState.players = Number(
    document.querySelector("#playersInput").value
  );

  if (searchState.location === "") {
    showToast("Please enter a location or course name.");
    document.querySelector("#locationInput").focus();
    renderCourses();
    return;
  }

  showToast("Search updated. Results still use sample data.");
  renderCourses();
});

document.querySelectorAll(".feature-filter, .preference-filter").forEach(input => input.addEventListener("change", renderCourses));
elements.sortInput.addEventListener("change", renderCourses);
elements.radiusInput.addEventListener("change", renderCourses);
elements.priceInput.addEventListener("input", () => {
  elements.priceValue.textContent = `$${elements.priceInput.value}`;
  renderCourses();
});

document.querySelector("#resetFilters").addEventListener("click", () => {
  document.querySelectorAll(".feature-filter, .preference-filter").forEach(input => input.checked = false);
  elements.priceInput.value = 100;
  elements.radiusInput.value = "10";
  elements.priceValue.textContent = "$100";
  elements.sortInput.value = "recommended";
  document.querySelector("#playersInput").value = "0";
  searchState.players = 0;
  renderCourses();
});

document.querySelector("#signInButton").addEventListener("click", () => showToast("Golfer accounts will be added in a later phase."));

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
document.querySelector("#dateInput").value = [
  tomorrow.getFullYear(),
  String(tomorrow.getMonth() + 1).padStart(2, "0"),
  String(tomorrow.getDate()).padStart(2, "0")
].join("-");

renderCourses();
