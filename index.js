//https://omdbapi.com/?apikey=41a91684&s=batman

const movieEl = document.querySelector(".movies__list");
const movieName = document.querySelector("#search__info");
const movieSort = document.querySelector(".sort--movie");
const loadingWrap = document.getElementById("loading");
let presentMovies = [];

async function searchMovies(event) {
  const inputValue = (event.target.value).trim(); //remove white space from the front and back
  movieName.textContent = inputValue;

  if (!inputValue) {
    presentMovies = [];
    movieEl.innerHTML = "";
    return;
  }

  const movies = await searching(inputValue); //await ensures spinner + delay
  presentMovies = movies;
  movieHTML(presentMovies);
}

//To get information from the API or empty if nothing is returned
async function getMovies(searchFor) {
  if (!searchFor || !searchFor.trim()) return [];
  const response = await fetch(
    `https://omdbapi.com/?apikey=41a91684&s=${searchFor}`
  );
  const userData = await response.json();
  return userData.Search || [];
}

// Adding a no picture image when no image is provided and mapping DOM to the API data 
function movieHTML(movieArr) {
  const fallbackPicture = "./assets/noImage.jpg"
  movieEl.innerHTML = movieArr
    .slice(0, 6)
    .map((movie) => `
    <div class="movie">
        <img class="movie__poster" src="${movie.Poster !== "N/A" ? movie.Poster : fallbackPicture}" 
         alt="${movie.Title}" onerror="this.onerror=null; this.src='${fallbackPicture}';">
      <div class="movie--about">
        <span class="movie--data movie__title">${movie.Title}</span>
        <div class="movie--data movie__year">${movie.Year}</div>
      </div>
    </div>`
  ).join("");
}


// Sort function for Movies
function sortMovie(event) {
  let sortValue = event.target.value;
  let sortedMovies = [...presentMovies];

  if (sortValue === "title-asc") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortValue === "title-desc") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortValue === "year-desc") {
    sortedMovies.sort((a, b) => b.Year - a.Year);
  } else if (sortValue === "year-asc") {
    sortedMovies.sort((a, b) => a.Year - b.Year);
  }

  movieHTML(sortedMovies);
}


// To show spinner function
function showSpinner(){
  loadingWrap?.classList.add("movies__loading")
}

// To hide Spinner function
function hideSpinner(){
  loadingWrap?.classList.remove("movies__loading")
}

const delay = parameter => new Promise(resolve => setTimeout(resolve, parameter));

async function searching(search, waitTime = 1500) {   //because promise is used, we use async function
  showSpinner();
  try {
    const [movies] = await Promise.all([
      getMovies(search),   // do the fetch
      delay(waitTime)     // ensure visible delay
    ]);
    return movies;
  } finally {
    hideSpinner();
  }
}

