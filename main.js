const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $hpInput = document.getElementById("your-hp");
const $characterImage = document.getElementById("character-img");
const displayHP = document.getElementById("overall-hp");
const displayHPValue = document.getElementById("stats");
const $displayName = document.getElementById("character-display-name");

// Display elements for character stats and inputs
const $displayStrength = document.getElementById("count-strength");
const $displayDexterity = document.getElementById("count-dexterity");
const $displayConstitution = document.getElementById("count-constitution");
const $displayIntelligence = document.getElementById("count-intelligence");
const $displayWisdom = document.getElementById("count-wisdom");
const $displayCharisma = document.getElementById("count-charisma");
const $characterNameInput = document.getElementById("character-name");

// Input elements for character stats and details
const $strengthInput = document.getElementById("strength-stat");
const $dexterityInput = document.getElementById("dexterity-stat");
const $constitutionInput = document.getElementById("constitution-stat");
const $intelligenceInput = document.getElementById("intelligence-stat");
const $wisdomInput = document.getElementById("wisdom-stat");
const $charismaInput = document.getElementById("charisma-stat");

// Input elements for character level and class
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

const classImages = {
  Wizard: "/images/Wizard.jpg",
  Warlock: "/images/Warlock.jpg",
  Rogue: "/images/Rogue.jpg",
  Cleric: "/images/Cleric.jpg",
  Paladin: "/images/Paladin.jpg",
  Ranger: "/images/Ranger.jpg",
  Bard: "/images/Bard.jpg",
  Monk: "/images/Monk.jpg",
  Druid: "/images/Druid.jpg",
  Sorcerer: "/images/Sorcerer.jpg",
  Fighter: "/images/Fighter.jpg",
  Barbarian: "/images/Barbarian.jpg",
};

$displayName.textContent = "Your Character's Name";
$displayHPValue.textContent = "0";
$displayStrength.textContent = "0";
$displayDexterity.textContent = "0";
$displayConstitution.textContent = "0";
$displayIntelligence.textContent = "0";
$displayWisdom.textContent = "0";
$displayCharisma.textContent = "0";
$displayLevel.textContent = "0";
$displayClass.textContent = "none";

function displayCharacter(character) {
  $displayName.textContent = character.name;
  $displayHPValue.textContent = character.hp;
  $displayStrength.textContent = character.strength;
  $displayDexterity.textContent = character.dexterity;
  $displayConstitution.textContent = character.constitution;
  $displayIntelligence.textContent = character.intelligence;
  $displayWisdom.textContent = character.wisdom;
  $displayCharisma.textContent = character.charisma;
  $characterImage.src =
    classImages[character.class] || "/images/placeholder.jpg";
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

  for (let i = 0; i < classes.length; i++) {
    if (character.class === classes[i]) {
      $classInput.selectedIndex = i;
      break;
    }
  }
}

$createButton.addEventListener("click", () => {
  const character = {
    name: $characterNameInput.value,
    hp: $hpInput.value,
    strength: Number($strengthInput.value),
    dexterity: Number($dexterityInput.value),
    constitution: Number($constitutionInput.value),
    intelligence: Number($intelligenceInput.value),
    wisdom: Number($wisdomInput.value),
    charisma: Number($charismaInput.value),
    image: $characterImage.src,
    counter: counter,
    level: $levelInput.value,
    class: $classInput.value,
  };
  displayCharacter(character);
});

const $resetBtn = document.querySelector(".reset-btn");

$resetBtn.addEventListener("click", () => {
  $characterNameInput.value = "";
  $hpInput.value = "";
  $strengthInput.value = "0";
  $dexterityInput.value = "0";
  $constitutionInput.value = "0";
  $intelligenceInput.value = "0";
  $wisdomInput.value = "0";
  $charismaInput.value = "0";
  $levelInput.value = "";
  $classInput.selectedIndex = 0;
  $characterImage.src = "/images/placeholder.jpg";
  resetCharacterDisplay();
});

function resetCharacterDisplay() {
  $displayName.textContent = "Your Character's Name";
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
  $displayCounter.textContent = "0";
  counter = 0;
}

$classInput.selectedIndex = 0;

$characterImage.src = "images/placeholder.jpg";

$createButton.addEventListener("click", () => {
  counter++;
  $displayCounter.textContent = counter;
});

$resetBtn.addEventListener("click", () => {
  counter = 0;
  $displayCounter.textContent = counter;
});

function characterClass(character) {
  for (let i = 0; i < classes.length; i++) {
    if (character.class === classes[i]) {
      $classInput.selectedIndex = i;
      break;
    }
  }
}
