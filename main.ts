// A status board for one very overdue five-minute job.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

class OverdueBoard {
  private day: number;
  private promisedMinutes: number;
  private confidence: string;
  private evidence: string;

  constructor(day: number, promisedMinutes: number) {
    this.day = day;
    this.promisedMinutes = promisedMinutes;
    this.confidence = "total confidence";
    this.evidence = "a color-coded spreadsheet";
  }

  headline(): string {
    return `Day ${this.day} update: the ${this.promisedMinutes}-minute task is now 94% complete,`;
  }

  confession(): string {
    return `which is exactly where it was on day one, but with ${this.confidence} and ${this.evidence}.`;
  }

  render(): string {
    return `${this.headline()} ${this.confession()}`;
  }
}

const board = new OverdueBoard(3, 5);
const note = board.render();
if ([...note].length > 160) {
  throw new Error("status update overran its own deadline and its character budget");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), note + "\n", "utf8");
console.log(note);
console.log(`characters: ${[...note].length}`);
