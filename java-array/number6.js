function printfootballclub() {
    // Array of football clubs
let clubs = [
  { name: "Arsenal", wins: 20, draws: 5, losses: 3 },
  { name: "Chelsea", wins: 21, draws: 6, losses: 1 },
  { name: "Liverpool", wins: 22, draws: 4, losses: 2 },
  { name: "Man City", wins: 19, draws: 7, losses: 2 },
  { name: "Man United", wins: 15, draws: 8, losses: 5 }
];

let topClub = "";
let highestPoints = 0;

// Loop through clubs
for (let i = 0; i < clubs.length; i++) {
  let club = clubs[i];

  // Calculate points
  let points = (club.wins * 3) + (club.draws * 1);

  // Print club name and points
  console.log(club.name + ": " + points + " points");

  // Track club with highest points
  if (points > highestPoints) {
    highestPoints = points;
    topClub = club.name;
  }
}

// Print club with most points
console.log("Top Club:", topClub);
}
printfootballclub();