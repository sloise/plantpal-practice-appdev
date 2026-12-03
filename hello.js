console.log("PlantPal is growing!");

var plants = ["Narra", "Balete", "Mango"];

plants.forEach(function(plant, index) {
  console.log((index + 1) + ". " + plant);
});

const readings = [
  { name: "Narra", moisture: 22 },
  { name: "Balete", moisture: 15 },
  { name: "Mango", moisture: 64 },
];

//Modified the function needsWater to return plants that have moisture less than 30; also modified the tree names
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
