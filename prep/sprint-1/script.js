// Begin with an empty state
const state = {
  films: [],
  searchTerm: "",
};

const endpoint =
  "https://curriculum.codeyourfuture.io/itp/dummy-apis/films.json";

const fetchFilms = async () => {
  const response = await fetch(endpoint);
  return await response.json();
};

fetchFilms().then((films) => {
  state.films = films;
  render();
});

const template = document.getElementById("film-card");
const resultsContainer = document.getElementById("results");

const createFilmCard = ({ title, director, certificate, duration }) => {
  const card = template.content.cloneNode(true);

  // Now we are querying our cloned fragment, not the entire page.
  card.querySelector("h3").textContent = title;
  card.querySelector("[data-director]").textContent = `Director: ${director}`;
  card.querySelector("time").textContent = `${duration} minutes`;
  card.querySelector("[data-certificate]").textContent =
    `Certificate: ${certificate}`;
  // Return the card, rather than directly appending it to the page
  return card;
};

const searchBox = document.getElementById("search");
searchBox.addEventListener("input", handleSearchInput);

function handleSearchInput(event) {
  state.searchTerm = event.target.value;
  render();
}

function render() {
  const searchTerm = state.searchTerm.toLowerCase();
  const filteredFilms = state.films.filter((film) =>
    film.title.toLowerCase().includes(searchTerm)
  );
  const filmCards = filteredFilms.map(createFilmCard);
  resultsContainer.textContent = "";
  resultsContainer.append(...filmCards);
}

render();
