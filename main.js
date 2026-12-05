// character form inputs and display elements for a web-based TTRPG player character companion tool

// Input elements for character name, level, class, and HP
const $characterNameInput = document.getElementById("character-display-name");
const $levelInput = document.getElementById("character-level");
const $classInput = document.getElementById("character-class");
const $hpInput = document.getElementById("stats");

// character preview elements
const $displayCharacterName = document.getElementById("character-display-name");
const $displayLevel = document.getElementById("character-display-level");
const $displayCharacterClass = document.getElementById(
  "character-display-class",
);
const $displayHP = document.getElementById("character-display-hp");
const $displayCharacterImage = document.getElementById("character-img");

// stat counter in form
const $counter = document.getElementById("your-hp");
const $strengthInput = document.getElementById("strength-stat");
const $dexterityInput = document.getElementById("dexterity-stat");
const $constitutionInput = document.getElementById("constitution-stat");
const $intelligenceInput = document.getElementById("intelligence-stat");
const $wisdomInput = document.getElementById("wisdom-stat");
const $charismaInput = document.getElementById("charisma-stat");

// form stat counters for each ability score
const $strengthCounter = document.getElementById("count-strength");
const $dexterityCounter = document.getElementById("count-dexterity");
const $constitutionCounter = document.getElementById("count-constitution");
const $intelligenceCounter = document.getElementById("count-intelligence");
const $wisdomCounter = document.getElementById("count-wisdom");
const $charismaCounter = document.getElementById("count-charisma");

// Button element for resetting the character form
const $resetButton = document.getElementById("reset-btn");
const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");

// Array of available character classes and their corresponding images
const classes = [
  "Wizard",
  "Warlock",
  "Rogue",
  "Cleric",
  "Paladin",
  "Ranger",
  "Bard",
  "Monk",
  "Druid",
  "Sorcerer",
  "Fighter",
  "Barbarian",
];

// Object mapping character classes to their corresponding image paths

const classImages = {
  Wizard: "images/Wizard.jpg",
  Warlock: "images/Warlock.jpg",
  Rogue: "images/Rogue.jpg",
  Cleric: "images/Cleric.jpg",
  Paladin: "images/Paladin.jpg",
  Ranger: "images/Ranger.jpg",
  Bard: "images/Bard.jpg",
  Monk: "images/Monk.jpg",
  Druid: "images/Druid.jpg",
  Sorcerer: "images/Sorcerer.jpg",
  Fighter: "images/Fighter.jpg",
  Barbarian: "images/Barbarian.jpg",
};

// general function to update the character image based on the selected class
function generateCharacter() {
  const characterName = $characterNameInput.value;
  const level = $levelInput.value;
  const characterClass = $classInput.value;
  const hp = $hpInput.value;

  $displayCharacterName.textContent = characterName || "Character Name";
  $displayLevel.textContent = level || "0";
  $displayCharacterClass.textContent = characterClass || "none";
  $displayHP.textContent = hp || "";
  $displayCharacterImage.src = classImages[characterClass] || "";

  updateCharacterImage(characterClass);
  updateStatDisplay();
}

// Function to update the character image based on the selected class
function updateCharacterImage(selectedClass) {
  $displayCharacterImage.src =
    classImages[selectedClass] || "images/placeholder.jpg";
}

// update stat display based on input values
function updateStatDisplay() {
  $strengthCounter.textContent = $strengthInput.textContent || "0";
  $dexterityCounter.textContent = $dexterityInput.textContent || "0";
  $constitutionCounter.textContent = $constitutionInput.textContent || "0";
  $intelligenceCounter.textContent = $intelligenceInput.textContent || "0";
  $wisdomCounter.textContent = $wisdomInput.textContent || "0";
  $charismaCounter.textContent = $charismaInput.textContent || "0";
}

// Event listener to update the character image when the class input changes
$classInput.addEventListener("change", (event) => {
  updateCharacterImage(event.target.value);
});

// local storage for character data
function saveCharacterToLocalStorage() {
  const characterData = {
    name: $characterNameInput.value,
    level: $levelInput.value,
    class: $classInput.value,
    hp: $hpInput.value,
    strength: $strengthInput.value,
    dexterity: $dexterityInput.value,
    constitution: $constitutionInput.value,
    intelligence: $intelligenceInput.value,
    wisdom: $wisdomInput.value,
    charisma: $charismaInput.value,
  };
  localStorage.setItem("characterData", JSON.stringify(characterData));
}
// Event listener to save character data when the save button is clicked
$saveButton.addEventListener("click", saveCharacterToLocalStorage);

// Function to load character data from local storage
function loadCharacterFromLocalStorage() {
  const savedCharacter = localStorage.getItem("characterData");
  if (savedCharacter) {
    const characterData = JSON.parse(savedCharacter);

    $characterNameInput.value = characterData.name || "";
    $levelInput.value = characterData.level || "";
    $classInput.value = characterData.class || "";
    $hpInput.value = characterData.hp || "";

    $strengthInput.value = characterData.strength || "0";
    $dexterityInput.value = characterData.dexterity || "0";
    $constitutionInput.value = characterData.constitution || "0";
    $intelligenceInput.value = characterData.intelligence || "0";
    $wisdomInput.value = characterData.wisdom || "0";
    $charismaInput.value = characterData.charisma || "0";
    generateCharacter();
  }
}

localStorage.setItem(
  "characterData",
  JSON.stringify({
    name: $characterNameInput.value,
    level: $levelInput.value,
    class: $classInput.value,
    hp: $hpInput.value,
    strength: $strengthInput.value,
    dexterity: $dexterityInput.value,
    constitution: $constitutionInput.value,
    intelligence: $intelligenceInput.value,
    wisdom: $wisdomInput.value,
    charisma: $charismaInput.value,
  }),
);

// create a new character and save it to local storage
function Character() {
  $characterNameInput.value = "";
  $levelInput.value = "";
  $classInput.value = "";
  $hpInput.value = "";
  $strengthInput.value = "";
  $dexterityInput.value = "";
  $constitutionInput.value = "";
  $intelligenceInput.value = "";
  $wisdomInput.value = "";
  $charismaInput.value = "";
  saveCharacterToLocalStorage();
}

$newCharacterButton.addEventListener("click", Character);

// Load character data when the page loads
window.addEventListener("load", loadCharacterFromLocalStorage);

// create character
$createCharacterButton.addEventListener("click", generateCharacter);

// save character
$saveButton.addEventListener("click", () => {
  generateCharacter();
  saveCharacterToLocalStorage();
});

// load character from local storage
window.addEventListener("load", loadCharacterFromLocalStorage);

// reset button

$resetButton.addEventListener("click", () => {
  $characterNameInput.value = "";
  $levelInput.value = "";
  $classInput.value = "";
  $hpInput.value = "";

  $strengthInput.textContent = "0";
  $dexterityInput.textContent = "0";
  $constitutionInput.textContent = "0";
  $intelligenceInput.textContent = "0";
  $wisdomInput.textContent = "0";
  $charismaInput.textContent = "0";

  $displayCharacterName.textContent = "Your Character Name";
  $displayLevel.textContent = "0";
  $displayClass.textContent = "none";
  $displayHp.textContent = "0";

  updateStatsDisplay();
  updateCharacterImage();

  localStorage.removeItem("characterData");
});

function saveCharacterToLocalStorage() {
  localStorage.setItem(
    "characterData",
    JSON.stringify({
      name: $characterNameInput.value,
      level: $levelInput.value,
      class: $classInput.value,
      hp: $hpInput.value,
      strength: $strengthInput.textContent,
      dexterity: $dexterityInput.textContent,
      constitution: $constitutionInput.textContent,
      intelligence: $intelligenceInput.textContent,
      wisdom: $wisdomInput.textContent,
      charisma: $charismaInput.textContent,
    }),
  );
}

$displayCharacterName.textContent = "Your Character";
$displayLevel.textContent = "0";
$displayClass.textContent = "none";
$displayHp.textContent = "0";
$displayStrength.textContent = "0";
$displayDexterity.textContent = "0";
$displayConstitution.textContent = "0";
$displayIntelligence.textContent = "0";
$displayWisdom.textContent = "0";
$displayCharisma.textContent = "0";

updateCharacterImage();

localStorage.removeItem("characterData");

// counter
$counterButton.addEventListener("click", () => {
  let count = parseInt(localStorage.getItem("counter") || "0", 10);
  count++;
  localStorage.setItem("counter", count);
  $counterDisplay.textContent = count;
});

// initialize counter if not already set
if (localStorage.getItem("counter") === null) {
  localStorage.setItem("counter", "0");
}

// increments
$incrementCounterButton.addEventListener("click", () => {
  let count = parseInt(localStorage.getItem("counter") || "0", 10);
  count++;
  localStorage.setItem("counter", count);
  $counterDisplay.textContent = count;
});

// decrement
$decrementCounterButton.addEventListener("click", () => {
  let count = parseInt(localStorage.getItem("counter") || "0", 10);
  count--;
  localStorage.setItem("counter", count);
  $counterDisplay.textContent = count;
});

// initialize counter display on page load
window.addEventListener("load", () => {
  let count = parseInt(localStorage.getItem("counter") || "0", 10);
  $counterDisplay.textContent = count;
});

// reset counter
$resetCounterButton.addEventListener("click", () => {
  localStorage.setItem("counter", "0");
  $counterDisplay.textContent = "0";
});
