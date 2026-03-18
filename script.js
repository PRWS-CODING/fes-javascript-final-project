"use strict";

let animes = [];

const animeContainer = document.querySelector(".anime");

function filterAnime(event) {
  const filter = event.target.value;

  if (filter === "A_TO_Z") {
    animes.sort((a, b) => a.title.localeCompare(b.title));
  } else if (filter === "Z_TO_A") {
    animes.sort((a, b) => b.title.localeCompare(a.title));
  } else if (filter === "RATING") {
    // Sorts by score, highest to lowest
    animes.sort((a, b) => b.score - a.score);
  }

  renderAnimes();
}

function renderAnimes() {
  const animeHtml = animes
    .map((anime) => {
      return `<div class="anime__card">
            <figure class="anime__img--wrapper">
              <img class="anime__img" src="${anime.images.jpg.image_url}" alt="${anime.title}">
            </figure>
            <div class="anime__title">${anime.title}</div>
            <div class="anime__ratings">Score: ${anime.score}</div>
          </div>`;
    })
    .join("");

  animeContainer.innerHTML = animeHtml;
}

fetchAnime();
async function fetchAnime() {
  try {
    animeContainer.innerHTML = "<h2>Loading...</h2>";

    const response = await fetch("https://api.jikan.moe/v4/top/anime");
    const data = await response.json();
    animes = data.data;
    renderAnimes();
  } catch (error) {
    console.error("Failed to fetch anime:", error);
    animeContainer.innerHTML =
      "<h2>Failed to load anime. Please try again.</h2>";
  }
}
