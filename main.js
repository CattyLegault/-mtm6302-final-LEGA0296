// 1. Initialize character form inputs and display elements for a web-based TTRPG player character companion tool

// character form inputs and display elements for a web-based TTRPG player character companion tool

// Input elements for character name, level, class, and HP
const $characterNameInput = document.getElementById("character-display-name");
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

// 2. Initialize buttons for character creation, saving, and resetting
// Buttons
const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $resetButton = document.getElementById("reset-btn");

// 3. Initialize character classes and their corresponding images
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

// 4. Initialize functions for updating character display and handling character creation/reset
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

// 5. Function to update the stat display based on the current counter values
function updateStatDisplay() {
  $displayStrength.textContent = $strengthCounter.textContent;
  $displayDexterity.textContent = $dexterityCounter.textContent;
  $displayConstitution.textContent = $constitutionCounter.textContent;
  $displayIntelligence.textContent = $intelligenceCounter.textContent;
  $displayWisdom.textContent = $wisdomCounter.textContent;
  $displayCharisma.textContent = $charismaCounter.textContent;
}

//

// 6. Function to generate a character based on input values
// This function reads the input values for character name, level, class, and HP,
// updates the display elements accordingly, and updates the character image and stats.
// generate character function
function generateCharacter() {
  const characterName = $characterNameInput.value;
  const level = $levelInput.value;
  const characterClass = $classInput.value;
  const hp = $hpInput.value;

  $displayCharacterName.textContent = characterName || "Your Character";
  $displayLevel.textContent = level || "0";
  $displayCharacterClass.textContent = characterClass || "none";
  $displayHP.textContent = hp || "0";

  // 6. Update the character image and stats based on the selected class and current stat counters
  // Update the character image based on the selected class
  updateCharacterImage(characterClass);
  updateStatDisplay();
}

// Update the character image based on the selected class, with a placeholder if none is selected
function updateCharacterImage(selectedClass) {
  $displayCharacterImage.src =
    classImages[selectedClass] || "images/placeholder.jpg";
}

// 7. Function to save character data to local storage
// Reset character display to default values
function resetCharacterDisplay() {
  // reset form input
  $characterNameInput.value = "";
  $levelInput.value = "1";
  $classInput.value = "";
  $hpInput.value = "0";

  // reset stat counters
  $strengthCounter.textContent = "0";
  $dexterityCounter.textContent = "0";
  $constitutionCounter.textContent = "0";
  $intelligenceCounter.textContent = "0";
  $wisdomCounter.textContent = "0";
  $charismaCounter.textContent = "0";

  // reset character display
  $displayCharacterName.textContent = "Your Character";
  $displayLevel.textContent = "0";
  $displayCharacterClass.textContent = "none";
  $displayHP.textContent = "0";
  $displayCharacterImage.src = "images/placeholder.jpg";

  updateStatDisplay();

  updateCharacterImage("");

  localStorage.removeItem("characterData");
}

// got the Local Storage working for character data successfully

// 8. Function to load character data from local storage and populate the form and display
// This function reads the character data from local storage, if available,
// and updates the form inputs and display elements accordingly.
// Event listeners for buttons
$createButton.addEventListener("click", generateCharacter);
$resetButton.addEventListener("click", resetCharacterDisplay);
$saveButton.addEventListener("click", saveCharacterData);
//$classInput.addEventListener("change", () =>
//  updateCharacterImage($classInput.value),
//);

// toggle update mode for character creation button
const toggleButton = document.querySelector("#create-character-btn");
toggleButton.addEventListener("click", () => {
  toggleUpdateMode(toggleButton);
});

// was able to toggle update mode for the character creation button successfully on click

// 9. Function to toggle update mode for the character creation button
// This function toggles the "update-mode" class on the character form,
// updates the aria-pressed attribute, and changes the button text accordingly.
// managed to toggle update mode for character creation button
function toggleUpdateMode(toggleButton) {
  document.querySelector("#character-form").classList.toggle("update-mode");
  const isUpdateMode = document
    .querySelector("#character-form")
    .classList.contains("update-mode");
  toggleButton.setAttribute("aria-pressed", isUpdateMode);
  toggleButton.textContent = isUpdateMode
    ? "Update Character"
    : "Create Character";
}

// 10. Initialize the page with the current character data and stat display
// This ensures that the stat counters, character image, and form inputs reflect
// the saved character data when the page is loaded.
// Initialize stat display on page load
updateStatDisplay();
// Initialize character image on page load
updateCharacterImage($classInput.value);
loadCharacterData();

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

// 11. Function to update the stat counters when the user interacts with the increment/decrement buttons
// This function ensures that the displayed stat values are updated and saved to local storage.
function loadCharacterData() {
  const characterData = JSON.parse(localStorage.getItem("characterData"));
  if (characterData) {
    $characterNameInput.value = characterData.name;
    $levelInput.value = characterData.level;
    $classInput.value = characterData.class;
    $hpInput.value = characterData.hp;
    $strengthCounter.textContent = characterData.strength;
    $dexterityCounter.textContent = characterData.dexterity;
    $constitutionCounter.textContent = characterData.constitution;
    $intelligenceCounter.textContent = characterData.intelligence;
    $wisdomCounter.textContent = characterData.wisdom;
    $charismaCounter.textContent = characterData.charisma;
    generateCharacter();
  }
}

// I was able to finally get this fixed by ensuring that the character data is loaded and the stat counters are initialized correctly on page load.

// 12. Initialize the stat counters with the current values from the display elements
// This ensures that the increment/decrement buttons reflect the correct starting values.
// Load character data on page load
loadCharacterData();

// Save character data whenever it is updated
$createButton.addEventListener("click", saveCharacterData);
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

// 13. Function to handle the increment and decrement button clicks for each stat
// This function updates the counter display and saves the character data whenever a button is clicked.
function updateCounter(counter, display, increment, decrement) {
  increment.addEventListener("click", () => {
    let count = Number(counter.textContent);
    count++;
    counter.textContent = count;
    //display.textContent = count;
    saveCharacterData();
  });
  decrement.addEventListener("click", () => {
    let count = Number(counter.textContent);
    if (count > 0) {
      count--;
    }
    counter.textContent = count;
    //display.textContent = count;
    saveCharacterData();
  });
}

// 14. Initialize the stat counters with the current values from the display elements
// This ensures that the increment/decrement buttons start with the correct values.
updateCounter(
  $strengthCounter,
  $displayStrength,
  document.getElementById("increment-strength"),
  document.getElementById("decrement-strength"),
);
updateCounter(
  $dexterityCounter,
  $displayDexterity,
  document.getElementById("increment-dexterity"),
  document.getElementById("decrement-dexterity"),
);
updateCounter(
  $constitutionCounter,
  $displayConstitution,
  document.getElementById("increment-constitution"),
  document.getElementById("decrement-constitution"),
);
updateCounter(
  $intelligenceCounter,
  $displayIntelligence,
  document.getElementById("increment-intelligence"),
  document.getElementById("decrement-intelligence"),
);
updateCounter(
  $wisdomCounter,
  $displayWisdom,
  document.getElementById("increment-wisdom"),
  document.getElementById("decrement-wisdom"),
);
updateCounter(
  $charismaCounter,
  $displayCharisma,
  document.getElementById("increment-charisma"),
  document.getElementById("decrement-charisma"),
);

// Got some help from the professor with the counter update logic to ensure the increment and decrement buttons correctly update the stat counters and save the character data.
// End of counter update logic
