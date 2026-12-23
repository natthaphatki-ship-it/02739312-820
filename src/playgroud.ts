import type { Equipment } from "./models.js";

const camera: Equipment = {
  id: 1,
  name: "กล้อง Canon EOS R50",
  category: "กล้อง",
  status: "available",
};

function countAvailable(list: Equipment[]): number {
  return list.filter((item) => item.status === "available").length;
}

countAvailable([camera]);
console.log(camera.name);
