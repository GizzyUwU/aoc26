import readLinesIterator from "../../lib/readLines";
import path from "node:path";
import ora from "ora";
let currentPos = 0;
let totalDistance = 0;
const colours = "roygbv"
export default async function day2() {
  const inputFile = path.join(import.meta.dir, "input.txt");
  if (inputFile.length === 0) return;
  const part1Log = ora("Calculating distance travelled...").start();
  const part2Log = ora("").start();
  const counts: number[] = [];
  for await (const line of readLinesIterator(inputFile)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    for (const char of trimmed) {
      const i = colours.indexOf(char);
      if (i !== -1) counts[i] = (counts[i] ?? 0) + 1;
      let distance = 0;
      while (currentPos !== i) {
        currentPos++;
        if (currentPos >= colours.length) currentPos = 0;
        distance++;
      }

      if (distance === 0) distance = 6;
      totalDistance += distance
    }
  }

  part1Log.stopAndPersist({
    text: "Part 1 Result: " + totalDistance
  })

  currentPos = 0;
  totalDistance = 0;
  let remaining = counts.reduce((sum, count) => sum + count, 0);
  while (remaining > 0) {
    let bestI = -1;
    let bestD = -1;
    for (let i = 0; i < colours.length; i++) {
      if ((counts[i] ?? 0) === 0) continue;
      let pos = currentPos;
      let distance = 0;
      while (pos !== i) {
        pos++;
        if (pos >= colours.length) pos = 0;
        distance++;
      }
      if (distance === 0) distance = 6;
      if (distance > bestD) {
        bestD = distance
        bestI = i
      }
    }

    counts[bestI] = (counts[bestI] ?? 0) - 1;
    currentPos = bestI;
    totalDistance += bestD;
    remaining--;
  }

  part2Log.stopAndPersist({
    text: "Part 2 Result: " + totalDistance
  })
}
