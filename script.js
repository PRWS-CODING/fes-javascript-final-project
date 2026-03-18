"use strict";

let animes = [];

const animeContainer = document.querySelector(".anime");
const searchInput = document.getElementById("search");

searchInput.addEventListener("change", (event) => {
  fetchAnime(event.target.value);
});

function filterAnime(event) {
  const filter = event.target.value;

  if (filter === "A_TO_Z") {
    animes.sort((a, b) => a.title.localeCompare(b.title));
  } else if (filter === "Z_TO_A") {
    animes.sort((a, b) => b.title.localeCompare(a.title));
  } else if (filter === "RATING") {
    animes.sort((a, b) => b.score - a.score);
  }

  renderAnimes();
}

function renderAnimes() {
  const animeHtml = animes
    .map((anime) => {
      return `<a href="${anime.url}" class="anime__card" target="_blank">
            <figure class="anime__img--wrapper">
              <img class="anime__img" src="${anime.images.jpg.image_url}" alt="${anime.title}">
            </figure>
            <div class="anime__title">${anime.title}</div>
            <div class="anime__ratings">Score: ${anime.score}</div>
          </a>`;
    })
    .join("");

  animeContainer.innerHTML = animeHtml;
}

fetchAnime();
async function fetchAnime(query) {
  try {
    animeContainer.innerHTML = new Array(9)
      .fill(0)
      .map(() => {
        return `<div class="anime__card">
            <figure class="anime__img--wrapper">
              <div class="anime__img skeleton"></div>
            </figure>
            <div class="anime__title skeleton skeleton-text"></div>
            <div class="anime__ratings skeleton skeleton-text"></div>
          </div>`;
      })
      .join("");

    const url = query
      ? `https://api.jikan.moe/v4/anime?q=${query}`
      : "https://api.jikan.moe/v4/anime";

    const response = await fetch(url);
    const data = await response.json();
    animes = data.data;
    renderAnimes();
  } catch (error) {
    console.error("Failed to fetch anime:", error);
    animeContainer.innerHTML =
      "<h2>Failed to load anime. Please try again.</h2>";
  }
}
