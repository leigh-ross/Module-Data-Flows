// Begin with an empty state
const state = {
  films: [],
  searchTerm: "",
};

const endpoint =
  "https://curriculum.codeyourfuture.io/itp/dummy-apis/films.json";

// 1. Grab DOM elements FIRST
const template = document.getElementById("film-card");
const resultsContainer = document.getElementById("results");
const searchBox = document.getElementById("search");

// 2. Define your functions
const fetchFilms = async () => {
  const response = await fetch(endpoint);
  return await response.json();
};

fetchFilms().then((films) => {
  // When the fetchFilms Promise resolves, this callback will be called.
  state.films = films;
  render();
});

const createFilmCard = ({ title, director, certificate, duration }) => {
  const card = template.content.cloneNode(true);
  card.querySelector("h3").textContent = title;
  card.querySelector("[data-director]").textContent = `Director: ${director}`;
  card.querySelector("time").textContent = `${duration} minutes`;
  card.querySelector("[data-certificate]").textContent =
    `Certificate: ${certificate}`;
  return card;
};

function render() {
  const searchTerm = state.searchTerm.toLowerCase();
  const filteredFilms = state.films.filter((film) =>
    film.title.toLowerCase().includes(searchTerm)
  );
  const filmCards = filteredFilms.map(createFilmCard);
  resultsContainer.textContent = "";
  resultsContainer.append(...filmCards);
}

function handleSearchInput(event) {
  state.searchTerm = event.target.value;
  render();
}

// 3. Attach event listeners
searchBox.addEventListener("input", handleSearchInput);

// 4. Finally, fetch the data and render
fetchFilms()
  .then((films) => {
    state.films = films;
    render();
  })
  .catch((error) => {
    console.error("Failed to load films:", error);
    resultsContainer.textContent =
      "Sorry, there was an error loading the films.";
  });

render(); // Initial render (shows blank state until fetch finishes)
