import readLinesIterator from "../../lib/readLines";
import path from "node:path";
import ora from "ora";

export default async function day1() {
  const inputFile = path.join(import.meta.dir, "input.txt");
  if (inputFile.length === 0) return;
  const part1Log = ora("Calculating the most common appearing...").start();
  const part2Log = ora("").start();
  const trees = new Set<string>();
  let y = 0;
  for await (const line of readLinesIterator(inputFile)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    for (let x = 0; x < trimmed.length; x++) {
      if (trimmed[x] === "#") {
        trees.add(`${x},${y}`);
      }
    }
    y++;
  }

  const points = Array.from(trees, (point) => {
    const [x, y] = point.split(",").map(Number);
    return { x, y };
  });

  let total = 0;
  for (let row = 0; row < y; row++) {
    const currentRow = points.filter((point) => point.y === row);
    for (let i = 0; i < currentRow.length; i++) {
      for (let j = i + 1; j < currentRow.length; j++) {
        const left = currentRow[i];
        const right = currentRow[j];
        if (!left || !right) continue;
        const sideLength = (right.x ?? 0) - (left.x ?? 0);
        const bottomY = row + sideLength;
        const bottomLeft = `${left.x ?? 0},${bottomY}`;
        const bottomRight = `${right.x ?? 0},${bottomY}`;
        if (trees.has(bottomLeft) && trees.has(bottomRight)) total++;
      }
    }
  }

  part1Log.stopAndPersist({
    text: "Part 1 Result: " + total,
  });

  let part2Total = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i];
      const b = points[j];
      if (!a || !b) continue;
      const horizDistance = (b.x ?? 0) - (a.x ?? 0);
      const vertDistance = (b.y ?? 0) - (a.y ?? 0);
      const corner1X = (a.x ?? 0) + (b.x ?? 0) - vertDistance;
      const corner1Y = (a.y ?? 0) + (b.y ?? 0) + horizDistance;
      const corner2X = (a.x ?? 0) + (b.x ?? 0) + vertDistance
      const corner2Y = (a.y ?? 0) + (b.y ?? 0) - horizDistance
      if (corner1X % 2 !== 0 || corner1Y % 2 !== 0 || corner2X % 2 !== 0 || corner2Y % 2 !== 0) continue;
      const corner1 = `${corner1X / 2},${corner1Y / 2}`;
      const corner2 = `${corner2X / 2},${corner2Y / 2}`;
      if (trees.has(corner1) && trees.has(corner2)) part2Total++
    }
  }

  part2Total /= 2
  part2Log.stopAndPersist({
    text: "Part 2 Result: " + part2Total
  })
}
