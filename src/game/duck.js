import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
} from "./constants";

export function createDuck() {
  return {
    x: -100,
    y: Math.random() * (CANVAS_HEIGHT - 200) + 50,
    width: 80,
    height: 60,
    speed: 0.3,
  };
}

export function updateDuck(duck) {
  const updatedDuck = { ...duck };

  updatedDuck.x += updatedDuck.speed;

  if (updatedDuck.x > CANVAS_WIDTH + 100) {
    updatedDuck.x = -100;

    updatedDuck.y =
      Math.random() * (CANVAS_HEIGHT - 200) + 50;
  }

  return updatedDuck;
}
