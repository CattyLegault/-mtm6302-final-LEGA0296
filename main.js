// character form inputs and display elements for a web-based TTRPG player character companion tool

// Input elements for character name, level, class, and HP
const $characterNameInput = document.getElementById("character-name");
const $levelInput = document.getElementById("character-level");
const $classInput = document.getElementById("character-class");
const $hpInput = document.getElementById("your-hp");

// Display elements for character name, level, class, HP, and image
const $displayCharacterName = document.getElementById("display-character-name");
const $displayLevel = document.getElementById("display-level");
const $displayCharacterClass = document.getElementById("display-class");
const $displayHP = document.getElementById("display-hp");
const $displayCharacterImage = document.getElementById(
  "display-character-image",
);
const $displayStrength = document.getElementById("display-strength");
const $displayDexterity = document.getElementById("display-dexterity");
const $displayConstitution = document.getElementById("display-constitution");
const $displayIntelligence = document.getElementById("display-intelligence");
const $displayWisdom = document.getElementById("display-wisdom");
const $displayCharisma = document.getElementById("display-charisma");

// stat counter display
const $strengthCounter = document.getElementById("count-strength");
const $dexterityCounter = document.getElementById("count-dexterity");
const $constitutionCounter = document.getElementById("count-constitution");
const $intelligenceCounter = document.getElementById("count-intelligence");
const $wisdomCounter = document.getElementById("count-wisdom");
const $charismaCounter = document.getElementById("count-charisma");

// Buttons
const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $resetButton = document.getElementById("reset-btn");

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

// stat display
function updateCharacterImage(characterClass) {
  $displayCharacterImage.src = classImages[characterClass] || "";
}

function updateStatDisplay() {
  $displayStrength.textContent = $strengthCounter.textContent;
  $displayDexterity.textContent = $dexterityCounter.textContent;
  $displayConstitution.textContent = $constitutionCounter.textContent;
  $displayIntelligence.textContent = $intelligenceCounter.textContent;
  $displayWisdom.textContent = $wisdomCounter.textContent;
  $displayCharisma.textContent = $charismaCounter.textContent;
}

// generate character function
function generateCharacter() {
  const characterName = $characterNameInput.value;
  const level = $levelInput.value;
  const characterClass = $classInput.value;
  const hp = $hpInput.value;
  $displayCharacterName.textContent = characterName || "Your Character";
  $displayLevel.textContent = level || "1";
  $displayCharacterClass.textContent = characterClass || "none";
  $displayHP.textContent = hp || "0";

  // Update the character image based on the selected class
  updateCharacterImage(characterClass);
}

// Update the character image based on the selected class, with a placeholder if none is selected
function updateCharacterImage(selectedClass) {
  $displayCharacterImage.src =
    classImages[selectedClass] || "images/placeholder.jpg";
}

// Reset character display to default values
function resetCharacterDisplay() {
  $displayCharacterName.textContent = "Your Character";
  $displayLevel.textContent = "1";
  $displayCharacterClass.textContent = "none";
  $displayHP.textContent = "0";
  $displayCharacterImage.src = "images/placeholder.jpg";
  updateStatDisplay();
}

// Event listeners for buttons
$createButton.addEventListener("click", generateCharacter);
$resetButton.addEventListener("click", resetCharacterDisplay);
$classInput.addEventListener("change", () =>
  updateCharacterImage($classInput.value),
);

// Event listeners for stat counters
$strengthCounter.addEventListener("input", updateStatDisplay);
$dexterityCounter.addEventListener("input", updateStatDisplay);
$constitutionCounter.addEventListener("input", updateStatDisplay);
$intelligenceCounter.addEventListener("input", updateStatDisplay);
$wisdomCounter.addEventListener("input", updateStatDisplay);
$charismaCounter.addEventListener("input", updateStatDisplay);

// Initialize stat display on page load
updateStatDisplay();
// Initialize character image on page load
updateCharacterImage($classInput.value);

// local storage for character data
function saveCharacterData() {
  const characterData = {
    name: $characterNameInput.value,
    level: $levelInput.value,
    class: $classInput.value,
    hp: $hpInput.value,
    strength: $strengthCounter.textContent,
    dexterity: $dexterityCounter.textContent,
    constitution: $constitutionCounter.textContent,
    intelligence: $intelligenceCounter.textContent,
    wisdom: $wisdomCounter.textContent,
    charisma: $charismaCounter.textContent,
  };
  localStorage.setItem("characterData", JSON.stringify(characterData));
}

function loadCharacterData() {
  const characterData = JSON.parse(localStorage.getItem("characterData"));
  if (characterData) {
    $characterNameInput.value = characterData.name || "";
    $levelInput.value = characterData.level || "1";
    $classInput.value = characterData.class || "none";
    $hpInput.value = characterData.hp || "0";
    $strengthCounter.textContent = characterData.strength || "0";
    $dexterityCounter.textContent = characterData.dexterity || "0";
    $constitutionCounter.textContent = characterData.constitution || "0";
    $intelligenceCounter.textContent = characterData.intelligence || "0";
    $wisdomCounter.textContent = characterData.wisdom || "0";
    $charismaCounter.textContent = characterData.charisma || "0";
    updateStatDisplay();
    updateCharacterImage($classInput.value);
  }
}

// Load character data on page load
loadCharacterData();

// Save character data whenever it is updated
$createButton.addEventListener("click", saveCharacterData);
$resetButton.addEventListener("click", saveCharacterData);
$classInput.addEventListener("change", saveCharacterData);
$strengthCounter.addEventListener("input", saveCharacterData);
$dexterityCounter.addEventListener("input", saveCharacterData);
$constitutionCounter.addEventListener("input", saveCharacterData);
$intelligenceCounter.addEventListener("input", saveCharacterData);
$wisdomCounter.addEventListener("input", saveCharacterData);
$charismaCounter.addEventListener("input", saveCharacterData);
$characterNameInput.addEventListener("input", saveCharacterData);
$levelInput.addEventListener("input", saveCharacterData);
$hpInput.addEventListener("input", saveCharacterData);
