const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $hpInput = document.getElementById("your-hp");
const $characterImage = document.getElementById("character-img");
const displayHP = document.getElementById("overall-hp");
const displayHPValue = document.getElementById("stats");
const displayName = document.getElementById("character-display-name");
const $displayStrength = document.getElementById("count-strength");
const $displayDexterity = document.getElementById("count-dexterity");
const $displayConstitution = document.getElementById("count-constitution");
const $displayIntelligence = document.getElementById("count-intelligence");
const $displayWisdom = document.getElementById("count-wisdom");
const $displayCharisma = document.getElementById("count-charisma");
const $characterNameInput = document.getElementById("character-name");
const $strengthInput = document.getElementById("count-strength");
const $dexterityInput = document.getElementById("count-dexterity");
const $constitutionInput = document.getElementById("count-constitution");
const $intelligenceInput = document.getElementById("count-intelligence");
const $wisdomInput = document.getElementById("count-wisdom");
const $charismaInput = document.getElementById("count-charisma");
const $levelInput = document.getElementById("character-level");
const $classInput = document.getElementById("character-class");
const $displayLevel = document.getElementById("display-level");
const $displayClass = document.getElementById("display-class");
const $resetButton = document.getElementById("reset-btn");
const $displayCounter = document.getElementById("display-counter");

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

function displayCharacter(character) {
  displayName.textContent = character.name;
  displayHPValue.textContent = character.hp;
  $displayStrength.textContent = character.strength;
  $displayDexterity.textContent = character.dexterity;
  $displayConstitution.textContent = character.constitution;
  $displayIntelligence.textContent = character.intelligence;
  $displayWisdom.textContent = character.wisdom;
  $displayCharisma.textContent = character.charisma;
  $characterImage.src = character.image;
  if (character.level) {
    $displayLevel.textContent = character.level;
  } else {
    $displayLevel.textContent = "0";
  }
  if (character.class) {
    $displayClass.textContent = character.class;
  } else {
    $displayClass.textContent = "none";
  }
}

$createButton.addEventListener("click", () => {
  const character = {
    name: $characterNameInput.value,
    hp: $hpInput.value,
    strength: Number($strengthInput.textContent),
    dexterity: Number($dexterityInput.textContent),
    constitution: Number($constitutionInput.textContent),
    intelligence: Number($intelligenceInput.textContent),
    wisdom: Number($wisdomInput.textContent),
    charisma: Number($charismaInput.textContent),
    image: $characterImage.src,
    level: $levelInput.value,
    class: $classInput.value,
  };
  displayCharacter(character);
});

//$resetButton = document.getElementById("reset-btn");

//const $resetBtn = document.querySelector(".reset-btn");

$resetButton.addEventListener("click", () => {
  $characterNameInput.value = "";
  $hpInput.value = "";
  $strengthInput.textContent = "0";
  $dexterityInput.textContent = "0";
  $constitutionInput.textContent = "0";
  $intelligenceInput.textContent = "0";
  $wisdomInput.textContent = "0";
  $charismaInput.textContent = "0";
  $levelInput.value = "";
  $classInput.value = "none";
  $characterImage.src = "/images/placeholder.jpg";
  resetCharacterDisplay();
});

function resetCharacterDisplay() {
  $displayName.textContent = "0";
  $displayHPValue.textContent = "0";
  $displayStrength.textContent = "0";
  $displayDexterity.textContent = "0";
  $displayConstitution.textContent = "0";
  $displayIntelligence.textContent = "0";
  $displayWisdom.textContent = "0";
  $displayCharisma.textContent = "0";
  $displayLevel.textContent = "0";
  $displayClass.textContent = "none";
  $characterImage.src = "images/placeholder.jpg";
}

$classInput.selectedIndex = 0;

$characterImage.src = "images/placeholder.jpg";

let counter = 0;
$displayCounter.textContent = counter;

$createButton.addEventListener("click", () => {
  counter++;
  $displayCounter.textContent = counter;
});

$resetButton.addEventListener("click", () => {
  counter = 0;
  $displayCounter.textContent = counter;
});

function incrementCounter() {
  counter++;
  $displayCounter.textContent = counter;
}

// if ($createButton.length) {
//   for (let i = 0; i < $createButton.length; i++) {
//     $createButton[i].addEventListener("click", incrementCounter);
//   }
// } else {
//   $createButton.addEventListener("click", incrementCounter);
// }
