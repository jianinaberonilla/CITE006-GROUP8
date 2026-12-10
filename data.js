const plants = [
  { name: "Fern", daysSinceWater: 3, every: 3 },
  { name: "Cactus", daysSinceWater: 5, every: 14 },
  { name: "Basil", daysSinceWater: 1, every: 2 },
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Aloe", daysSinceWater: 2, every: 10 },
];

// 1. What plants do we have? (map)
const names = plants.map((p) => p.name);
console.log(`Our plants: ${names.join(", ")}`);

// 2. Which plants need water today or tomorrow? (filter)
const thirsty = plants.filter((p) => p.every - p.daysSinceWater <= 1);
console.log(`Need water soon: ${thirsty.map((p) => p.name).join(", ")}`);

// 3. On average, how long since our plants were watered? (reduce)
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);
console.log(`Average days since watering: ${total / plants.length}`);