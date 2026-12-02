const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
];

let shortFilms = [];
let normalFilms = [];
let longFilms = [];

for (movie of movies){
    if (movie.durationInMinutes < 100){
        shortFilms.push(movie);
    } else if (movie.durationInMinutes >= 100 && movie.durationInMinutes <= 200 ){
        normalFilms.push(movie);
    } else {
        longFilms.push(movie);
    }
}

console.log(shortFilms);
console.log(normalFilms);
console.log(longFilms);