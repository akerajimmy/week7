// ==========================
// Part 2: JavaScript Functions
// ==========================

// Function to animate a box
function animateBox(boxId, transformValue, color) {
  const box = document.getElementById(boxId);
  box.style.transform = transformValue;
  box.style.background = color;
}

// Function to flip a card
function flipCard(cardId) {
  const card = document.getElementById(cardId);
  card.classList.toggle("flipped");
}

// ==========================
// Part 3: Event Listeners
// ==========================

// Animate box on button click
document.getElementById("animateBoxBtn").addEventListener("click", function() {
  animateBox("box", "translateX(200px) rotate(45deg)", "teal");
  // Return value example (not necessary but to demonstrate)
  console.log("Box animation triggered!");
});

// Flip card on button click
document.getElementById("flipCardBtn").addEventListener("click", function() {
  flipCard("card");
  console.log("Card flipped!");
});

// Example of scope demonstration
let globalMessage = "I'm global";

function showScopeDemo() {
  let localMessage = "I'm local";
  console.log(globalMessage); // Accessible
  console.log(localMessage);  // Accessible
}

showScopeDemo();
// console.log(localMessage); // ❌ Error: localMessage not accessible outside function
