const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $hpInput = document.getElementById("your-hp");
const $characterImage = document.getElementById("character-display");
const $characterNameInput = document.getElementById("character-name");
const $strengthInput = document.getElementById("count-strength");
const $dexterityInput = document.getElementById("count-dexterity");
const $constitutionInput = document.getElementById("count-constitution");
const $intelligenceInput = document.getElementById("count-intelligence");
const $wisdomInput = document.getElementById("count-wisdom");
const $charismaInput = document.getElementById("count-charisma");
const $levelInput = document.getElementById("character-level");
const $classInput = document.getElementById("character-class");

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
$classInput.innerHTML = classes
  .map((c) => `<option value="${c}">${c}</option>`)
  .join("");

console.log($classInput);

function createCharacter() {
  const character = {
    name: $characterNameInput.value,
    hp: $hpInput.value,
    strength: $strengthInput.value,
    dexterity: $dexterityInput.value,
    constitution: $constitutionInput.value,
    intelligence: $intelligenceInput.value,
    wisdom: $wisdomInput.value,
    charisma: $charismaInput.value,
    level: $levelInput.value,
    class: $classInput.value,
    image: $characterImage.src,
  };
  if ($characterImage.src) {
    character.image = $characterImage.src;
  }
  return character;
}
$createButton.addEventListener("click", () => {
  const character = createCharacter();
  console.log(character);
});

$saveButton.addEventListener("click", () => {
  const character = createCharacter();
  localStorage.setItem("savedCharacter", JSON.stringify(character));
});
function loadCharacter() {
  const savedCharacter = localStorage.getItem("savedCharacter");
  if (savedCharacter) {
    const character = JSON.parse(savedCharacter);
    $characterNameInput.value = character.name;
    $hpInput.value = character.hp;
    $strengthInput.value = character.strength;
    $dexterityInput.value = character.dexterity;
    $constitutionInput.value = character.constitution;
    $intelligenceInput.value = character.intelligence;
    $wisdomInput.value = character.wisdom;
    $charismaInput.value = character.charisma;
    $levelInput.value = character.level;
    $classInput.value = character.class;
    $characterImage.src = character.image;
  }
}
loadCharacter();

function handleLocalStorageItem(key) {
  const item = getLocalStorageItem(key);
  if (item) {
    return JSON.parse(item);
  }
  return null;
}

const savedCharacter = handleLocalStorageItem("savedCharacter");

function resetCharacter() {
  $characterNameInput.value = "";
  $hpInput.value = "";
  $strengthInput.value = "";
  $dexterityInput.value = "";
  $constitutionInput.value = "";
  $intelligenceInput.value = "";
  $wisdomInput.value = "";
  $charismaInput.value = "";
  $levelInput.value = "";
  $classInput.value = "";
  $characterImage.src = "";
}

const $resetButton = document.querySelector(".reset-btn");
$resetButton.addEventListener("click", () => {
  resetCharacter();
});

function getLocalStorageItem(key) {
  return localStorage.getItem(key);
}
getLocalStorageItem("savedCharacter");
