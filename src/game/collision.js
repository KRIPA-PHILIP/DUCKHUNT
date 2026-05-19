export function isHit(x, y, duck) {

  const dx = x - duck.x;
  const dy = y - duck.y;

  return (
    dx * dx + dy * dy <
    (duck.width / 2) * (duck.height / 2)
  );
}