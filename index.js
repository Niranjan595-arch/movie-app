const input = document.getElementById("inpt");
const button = document.getElementById("btn");
const movieContainer = document.getElementById("content");

const getMovie = async (cinema) => {
    const url = `https://www.omdbapi.com/?t=${cinema}&apikey=f08ea745`;
    const response = await fetch(url);
    const data = await response.json();
    showMovieData(data);
}

const showMovieData = (data) => {
    movieContainer.innerHTML = "";

    const Title = data.Title;
    const Poster = data.Poster;
    const Rating = data.imdbRating;
    const Genre = data.Genre;
    const Released = data.Released;
    const Runtime = data.Runtime;
    const Actors = data.Actors;
    const Plot = data.Plot;

    const movieBox = document.createElement("div");
    movieBox.className = "movie-box";

    const moviePoster = document.createElement("div");
    moviePoster.className = "movieposter";
    moviePoster.innerHTML = `<img src="${Poster}">`;

    const movieDetails = document.createElement("div");
    movieDetails.className = "movie-details";
    movieDetails.innerHTML = `
        <h2 class="movie-title">${Title}</h2>
        <p class="movie-rating">⭐ IMDb: ${Rating}</p>
        <p class="movie-genre">${Genre}</p>
        <p class="movie-released">Released: ${Released}</p>
        <p class="movie-runtime">Runtime: ${Runtime}</p>
        <p class="movie-cast">Cast: ${Actors}</p>
        <p class="movie-plot">Plot: ${Plot}</p>
    `;

    movieBox.appendChild(moviePoster);
    movieBox.appendChild(movieDetails);
    movieContainer.appendChild(movieBox);
}

button.addEventListener("click", () => {
    const moviename = input.value.trim();
    if (moviename !== "") getMovie(moviename);
});
