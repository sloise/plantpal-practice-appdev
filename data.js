const plants = [
    {
        name: "Monstera",
        daysSinceWater: 5,
        every: 7,
        light: "Bright",
        humidity: "Medium"
    },
    {
        name: "Snake Plant",
        daysSinceWater: 12,
        every: 14,
        light: "Low",
        humidity: "Low"
    },
    {
        name: "Pothos",
        daysSinceWater: 6,
        every: 7,
        light: "Medium",
        humidity: "Medium"
    },
    {
        name: "Peace Lily",
        daysSinceWater: 4,
        every: 5,
        light: "Medium",
        humidity: "High"
    },
    {
        name: "Aloe Vera",
        daysSinceWater: 10,
        every: 14,
        light: "Bright",
        humidity: "Low"
    }
];

// Question 1: What are the names of all registered plants?
const plantNames = plants.map((plant) => plant.name);

// Question 2: Which plants need watering soon?
const needsWater = plants.filter(
    (plant) => plant.daysSinceWater >= plant.every - 1
);

// Question 3: How many total days have passed since all plants were watered?
const totalDays = plants.reduce(
    (sum, plant) => sum + plant.daysSinceWater, 0
);

console.log("=== PLANTPAL DATA VIEWER ===");

console.log("\n1. All Registered Plants:");
console.log(plantNames);

console.log("\n2. Plants That Need Watering:");
console.log(needsWater);

console.log("\n3. Total Days Since Watering:");
console.log(totalDays);
