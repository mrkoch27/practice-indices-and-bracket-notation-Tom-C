let topMovies = [
["The Thin Red Line", "Sorcerer", "A Perfect World"],
["Children of Men", "Mad Max: Fury Road", "Robocop"],
["The Substance", "El Conde", "Moonrise Kingdom"],
];

console.log(topMovies)

//

console.log(topMovies[1][0]);

let row = 2;
let column = 1;

console.log(topMovies[row][column]);

for (let i = 0; i < topMovies.length; i++) {
 for (let j = 0; j < topMovies[i].length; j++) {
 console.log(topMovies[i][j]);
 }
}

