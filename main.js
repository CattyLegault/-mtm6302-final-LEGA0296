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
  { name: "Barbarian", hitDie: 12 },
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
function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

function getModifier(score) {
  if (isNaN(score)) {
    return 0;
  }
  return Math.floor((score - 10) / 2);
}

function getStatModifier(stat) {
  return modifiers[stat] || 0;
}

function getHitDie(characterClass) {
  const cls = classes.find((c) => c.name === characterClass);
  return cls ? cls.hitDie : 0;
}
function pickRandom(array) {
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}

function rollStat() {
  return Math.floor(Math.random() * 6) + 1;
}

function generateCharacter() {
  const abilities = {
    STR: rollStat(),
    DEX: rollStat(),
    CON: rollStat(),
    INT: rollStat(),
    WIS: rollStat(),
    CHA: rollStat(),
  };
  stats.forEach((stat) => {
    const input = document.getElementById(`${stat.toLowerCase()}-input`);
    abilities[stat] = parseInt(input.value, 10) || 0;
  });
  return abilities;
}

let count = 0;
const countDisplay = document.getElementById("count");

document.getElementById("increment").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

document.getElementById("decrement").addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.textContent = count;
  }
});
// Modifiers
const modifiers = {};
stats.forEach((stat) => {
  const input = document.getElementById(`${stat.toLowerCase()}-input`);
  input.addEventListener("input", () => {
    modifiers[stat] = getModifier(parseInt(input.value, 10));
  });
});

const abilityModifiers = {};
stats.forEach((stat) => {
  abilityModifiers[stat] = getModifier(
    parseInt(document.getElementById(`${stat.toLowerCase()}-input`).value, 10),
  );
});

const selectedClass = document.getElementById("character-class").value;
const hitDie = getHitDie(selectedClass);

return {
  selectedClass,
  hitDie,
  abilityModifiers,
};

$saveButton.getLocalStorage = () => {
  localStorage.setItem(
    "character",
    JSON.stringify({
      selectedClass,
      hitDie,
      abilityModifiers,
    }),
  );
};

console.log({
  selectedClass,
  hitDie,
  abilityModifiers,
});
