// add const for each element
const $createButton = document.getElementById("create-character-btn");
const $saveButton = document.getElementById("save-character-btn");
const $hpInput = document.getElementById("your-hp");
const $characterImage = document.getElementById("character-display");
const $characterNameInput = document.getElementById("character-name");
const $strengthInput = document.getElementById("str-input");
const $dexterityInput = document.getElementById("dex-input");
const $constitutionInput = document.getElementById("con-input");
const $intelligenceInput = document.getElementById("int-input");
const $wisdomInput = document.getElementById("wis-input");
const $charismaInput = document.getElementById("cha-input");
const $levelInput = document.getElementById("character-level");

// add const to stats
const stats = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
function getStatValue(stat) {
  const value = parseInt(getStatInput(stat), 10) || 0;
  if (isNaN(value)) {
    return 0;
  }
  return value;
}

function getStatModifier(stat) {
  return getAbilityModifier(getStatValue(stat));
}

function character() {
  return {
    name: $characterNameInput.value,
    level: parseInt($levelInput.value, 10) || 1,
    hitPoints: parseInt($hpInput.value, 10) || 0,
    stats: stats.reduce((acc, stat) => {
      acc[stat] = getStatValue(stat);
      return acc;
    }, {}),
  };
}

function getStatInput(stat) {
  return document.getElementById(`${stat.toLowerCase()}-input`).value || 0;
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
