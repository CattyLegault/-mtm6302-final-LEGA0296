// add const for each element
const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $hpInput = document.getElementById("hp-input");
const $characterImage = document.getElementById("character-display");
const $characterNameInput = document.getElementById("character-name");
const $characterClassInput = document.getElementById("character-class");
const $strengthInput = document.getElementById("str-input");
const $dexterityInput = document.getElementById("dex-input");
const $constitutionInput = document.getElementById("con-input");
const $intelligenceInput = document.getElementById("int-input");
const $wisdomInput = document.getElementById("wis-input");
const $charismaInput = document.getElementById("cha-input");
const $levelInput = document.getElementById("level");

// add arrays for the classes
const classes = [
  { name: "Warrior", hitDie: 12 },
  { name: "Wizard", hitDie: 10 },
  { name: "Rogue", hitDie: 10 },
  { name: "Cleric", hitDie: 8 },
  { name: "Paladin", hitDie: 6 },
  { name: "Ranger", hitDie: 8 },
  { name: "Bard", hitDie: 8 },
  { name: "Druid", hitDie: 6 },
  { name: "Monk", hitDie: 10 },
  { name: "Sorcerer", hitDie: 10 },
  { name: "Warlock", hitDie: 14 },
  { name: "Barbarian", hitDie: 16 },
];

const generateHitPoints = (characterClass) => {
  const hitDie = getHitDie(characterClass);
  return hitDie ? Math.floor(Math.random() * hitDie) + 1 : 0;
};

// add const to stats
const stats = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
function getStatValue(stat) {
  const value = parseInt(getStatInput(stat), 10) || 0;
  if (isNaN(value)) {
    return 0;
  }
  return value;
}

function getStatInput(stat) {
  return document.getElementById(`${stat.toLowerCase()}-input`).value || 0;
}

function getHitDie(characterClass) {
  const cls = classes.find((c) => c.name === characterClass);
  if (!cls) {
    console.error(`Class ${characterClass} not found`);
    return 0;
  }
  return cls.hitDie;
}

function generateCharacter() {
  const characterClass = $characterClassInput.value;
  const hitPoints = generateHitPoints(characterClass);
  return {
    name: $characterNameInput.value,
    level: parseInt($levelInput.value, 10) || 1,
    hitPoints,
    stats: stats.reduce((acc, stat) => {
      acc[stat] = getStatValue(stat);
      return acc;
    }, {}),
  };
}

function getAbilityModifier(statValue) {
  return Math.floor((statValue - 10) / 2);
}

const getStatModifier = (stat) =>
  getAbilityModifier(parseInt(getStatInput(stat), 10));
const calculateModifier = (stat) => {
  const value = parseInt(getStatInput(stat), 10);
  return getAbilityModifier(value);
};

getLocalStorageCharacter = () => {
  const character = localStorage.getItem("character");
  return character ? JSON.parse(character) : null;
};
