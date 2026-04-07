// function search(){
//     let data = await fetch('')
//     console.log(data);
    
// }
// search();
// let apiKey = '207619d';
const apiKey = "207619b";

let currentPage = 1;
let currentTitle = "";
let currentType = "";

document.querySelector('.btn').addEventListener('click', function () {
    currentTitle = document.querySelector('input').value;
    currentType = document.querySelector('select').value;
    currentPage = 1;

    getMovies();
});

function getMovies() {

    let moviesDiv = document.getElementById('movies');
    moviesDiv.innerHTML = "Loading...";

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${currentTitle}&type=${currentType}&page=${currentPage}`)
        .then(res => res.json())
        .then(data => {

            moviesDiv.innerHTML = "";

            if (data.Response === "False") {
                moviesDiv.innerHTML = "<h3>Movie not found!</h3>";
                return;
            }

            data.Search.forEach(movie => {

                moviesDiv.innerHTML += `
                    <div class="card p-3 mb-2 d-flex flex-row justify-content-between align-items-center">
                        <div>
                            <b>${movie.Title}</b> (${movie.Year})
                        </div>
                        <button class="btn btn-dark btn-sm" onclick="getDetails('${movie.imdbID}')">
                            Details
                        </button>
                    </div>
                `;
            });

            createPagination(data.totalResults);
        });
}

function createPagination(total) {

    let pages = Math.ceil(total / 10);
    let pagination = document.getElementById('pagination');

    pagination.innerHTML = "";

    for (let i = 1; i <= pages; i++) {

        pagination.innerHTML += `
            <button class="btn btn-outline-dark m-1 ${i === currentPage ? 'active' : ''}" 
            onclick="goToPage(${i})">
                ${i}
            </button>
        `;
    }
}

function goToPage(page) {
    currentPage = page;
    getMovies();
}


function getDetails(id) {

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`)
        .then(res => res.json())
        .then(data => {

            let details = document.getElementById('details');

            details.innerHTML = `
                <div class="card p-3">
                    <h3>${data.Title}</h3>
                    <p><b>Year:</b> ${data.Year}</p>
                    <p><b>Genre:</b> ${data.Genre}</p>
                    <p><b>Actors:</b> ${data.Actors}</p>
                    <p><b>Plot:</b> ${data.Plot}</p>
                    <img src="${data.Poster}" width="200">
                </div>
            `;
        });
}
