// add const for each element
const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $hpInput = document.getElementById("hp-input");
const $characterImage = document.getElementById("character-display");

// add arrays for the classes
const classes = [
  { name: "Warrior", hitDie: 10 },
  { name: "Wizard", hitDie: 6 },
  { name: "Rogue", hitDie: 8 },
  { name: "Cleric", hitDie: 8 },
  { name: "Paladin", hitDie: 6 },
  { name: "Ranger", hitDie: 8 },
  { name: "Bard", hitDie: 8 },
  { name: "Druid", hitDie: 6 },
  { name: "Monk", hitDie: 10 },
  { name: "Sorcerer", hitDie: 10 },
  { name: "Warlock", hitDie: 12 },
  { name: "Barbarian", hitdie: 12 },
];

// add const to stats
const stats = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];

// create event listener
$createButton.addEventListener("click", async () => {
  const characterName = document.getElementById("character-name").value;
  const characterClass = document.getElementById("character-class").value;
  const characterRace = document.getElementById("character-race").value;
  const hp = $hpInput.value;
});

// functions
function getModifier(score) {
  return Math.floor((score - 10) / 2);
}

function generateCharacter() {
  //  select an index from each array
  const randomClass = classes[Math.floor(Math.random() * classes.length)];
  const randomRace = race[Math.floor(Math.random() * races.length)];
  const randomBackground =
    background[Math.floor(Math.random() * backgrounds.length)];
  const randomAlignment =
    alignments[Math.floor(Math.random() * alignments.length)];
  return [randomClass, randomRace, randomBackground, randomAlignment];
}
