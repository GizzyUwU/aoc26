import readLinesIterator from "../../lib/readLines";
import path from "node:path";
import ora from "ora";

export default async function day1() {
  const inputFile = path.join(import.meta.dir, "input.txt");
  if (inputFile.length === 0) return;
  const part1Log = ora("Calculating the most common appearing...").start();
  const part2Log = ora("").start();
  let top = [];
  for await (const line of readLinesIterator(inputFile)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    top.push(Number(trimmed))
  }

  const freq = new Map<number, number>();
  for (const num of top) {
    freq.set(num, (freq.get(num) ?? 0) + 1);
  }
  const topThree = [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3).map(([num]) => num);

  const total = (topThree[0] ?? 0) * (topThree[1] ?? 0) * (topThree[2] ?? 0)
  part1Log.stopAndPersist({
    text: "Part 1 Result: " + total
  })

  const bottomThree = [...freq.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3).map(([num]) => num)

  const bottomTotal = (bottomThree[0] ?? 0) * (bottomThree[1] ?? 0) * (bottomThree[2] ?? 0)

  part2Log.stopAndPersist({
    text: "Part 2 Result: " + bottomTotal
  })
}
