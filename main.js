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

// add const to stats
const stats = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];

function getStatInput(stat) {
  return document.getElementById(`${stat.toLowerCase()}-input`).value;
}

import { DiceRoller } from "@dice-roller/rpg-dice-roller";

// // create event listener
// $createButton.addEventListener("click", async () => {
//   const characterName = document.getElementById("character-name").value;
//   const characterClass = document.getElementById("character-class").value;
//   const hp = $hpInput.value;
//   if (!characterName || !characterClass || !hp) {
//     alert("Please fill in all character details.");
//     return;
//   }
//   const selectedClass = characterClass;
//   const hitDie = getHitDie(characterClass);
//   const abilityModifiers = getAbilityModifiers();
// });

// $saveButton.addEventListener("click", () => {
//   const character = {
//     characterName,
//     characterClass: selectedClass,
//     hitDie,
//     abilityModifiers,
//   };
//   localStorage.setItem("character", JSON.stringify(character));
// });

// // functions
// function rollDice(sides) {
//   return Math.floor(Math.random() * sides) + 1;
// }

// function getAbilityModifiers() {
//   const abilityModifiers = {};
//   stats.forEach((stat) => {
//     abilityModifiers[stat] = getModifier(
//       parseInt(
//         document.getElementById(`${stat.toLowerCase()}-input`).value,
//         20,
//       ),
//     );
//   });
//   return abilityModifiers;
// }

// function getModifier(score) {
//   if (isNaN(score)) {
//     return 0;
//   }
//   return Math.floor((score - 20) / 2);
// }

// function getStatModifier(stat) {
//   return modifiers[stat] || 0;
// }

// function getHitDie(characterClass) {
//   const cls = classes.find((c) => c.name === characterClass);
//   return cls ? cls.hitDie : 0;
// }
// function pickRandom(array) {
//   const index = Math.floor(Math.random() * array.length);
//   return array[index];
// }

// function rollStat() {
//   return Math.floor(Math.random() * 6) + 1;
// }

// function generateCharacter() {
//   const abilities = {
//     STR: rollStat(),
//     DEX: rollStat(),
//     CON: rollStat(),
//     INT: rollStat(),
//     WIS: rollStat(),
//     CHA: rollStat(),
//   };
//   if (
//     abilities.STR +
//       abilities.DEX +
//       abilities.CON +
//       abilities.INT +
//       abilities.WIS +
//       abilities.CHA >
//     0
//   ) {
//     // Do something if at least one ability has a value
//     console.log("At least one ability has a value.");
//     alert("At least one ability has a value.");
//     return;
//   }

//   stats.forEach((stat) => {
//     const input = document.getElementById(`${stat.toLowerCase()}-input`);
//     abilities[stat] = parseInt(input.value, 10) || 0;
//   });
//   return abilities;
// }

// // request animation frame for dice roller (if needed)

// const rollDiceButton = document.getElementById("roll-dice-btn");
// const diceResult = document.getElementById("dice-result");

// rollDiceButton.addEventListener("click", () => {
//   const result = rollDice(20);
//   diceResult.textContent = result;
// });

// async function rollDiceAnimation() {
//   const result = rollDice(20);
//   diceResult.textContent = result;
//   await new Promise((resolve) => requestAnimationFrame(resolve));
//   await rollDiceAnimation();

//   if (result === 20) {
//     // Stop the animation if a natural 20 is rolled
//     return;
//   }
// }

// // let dice roller functionality

// let count = 0;
// const countDisplay = document.getElementById("counter");

// document.getElementById("increment").addEventListener("click", () => {
//   count++;
//   countDisplay.textContent = count;
// });

// document.getElementById("decrement").addEventListener("click", () => {
//   if (count > 0) {
//     count--;
//     countDisplay.textContent = count;
//   }
// });
// // Modifiers
// const modifiers = {};
// stats.forEach((stat) => {
//   const input = document.getElementById(`${stat.toLowerCase()}-input`);
//   input.addEventListener("input", () => {
//     modifiers[stat] = getModifier(parseInt(input.value, 10));
//   });
// });

// const abilityModifiers = {};
// stats.forEach((stat) => {
//   abilityModifiers[stat] = getModifier(
//     parseInt(document.getElementById(`${stat.toLowerCase()}-input`).value, 10),
//   );
// });

// const selectedClass = document.getElementById("character-class").value;
// const hitDie = getHitDie(selectedClass);

// return {
//   selectedClass,
//   hitDie,
//   abilityModifiers,
// };
