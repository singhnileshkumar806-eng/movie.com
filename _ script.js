const API_KEY = "11f3bd37";
let moviesData = [];

function searchMovie() {
    const movieName = document.getElementById("searchInput").value.trim();
    const container = document.getElementById("movieContainer");
    const errorMsg = document.getElementById("errorMessage");

    container.innerHTML = "";
    errorMsg.textContent = "";

    if (movieName === "") {
        alert("Please enter a movie title!");
        return;
    }

    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "False") {
                errorMsg.textContent = "Movie not found!";
                return;
            }
            moviesData = data.Search;
            displayMovies(moviesData);
        })
        .catch(() => {
            errorMsg.textContent = "Something went wrong!";
        });
}

function displayMovies(movies) {
    const container = document.getElementById("movieContainer");
    container.innerHTML = "";

    movies.forEach(movie => {
        fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${API_KEY}`)
            .then(res => res.json())
            .then(details => {
                const card = document.createElement("div");
                card.classList.add("movie-card");

                card.innerHTML = `
                    <img src="${details.Poster !== "N/A" ? details.Poster : 'https://via.placeholder.com/300'}">
                    <h3>${details.Title}</h3>
                    <p><strong>Year:</strong> ${details.Year}</p>
                    <p><strong>Genre:</strong> ${details.Genre}</p>
                    <p><strong>IMDb:</strong> ${details.imdbRating}</p>
                    <p>${details.Plot}</p>
                `;

                container.appendChild(card);
            });
    });
}

function sortMovies() {
    const option = document.getElementById("sortOption").value;

    if (option === "year") {
        moviesData.sort((a, b) => b.Year - a.Year);
        displayMovies(moviesData);
    }
}
