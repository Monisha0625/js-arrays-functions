
let aliens = ["Heatblast", "Four Arms", "XLR8", "Diamondhead"];

// List Aliens
function listAliens() {
console.log("List of Aliens:");
aliens.forEach(alien => console.log(alien));
}

listAliens();

// Add New Alien
function addAlien(alienName) {
aliens.push(alienName);
console.log(alienName + " added.");
}

addAlien("Wildmutt");
listAliens();

// Remove Alien
function removeAlien(alienName) {
let index = aliens.indexOf(alienName);

if (index !== -1) {
aliens.splice(index, 1);
console.log(alienName + " removed.");
} else {
console.log(alienName + " not found.");
}
}

removeAlien("XLR8");
listAliens();