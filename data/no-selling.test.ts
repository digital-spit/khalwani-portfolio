import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// The site shows work, it does not sell services (owner decision, 1 Jan 2027).
const SELLING =
  /ways I help|send the brief|>Engagements<|retained|advisory|have a brief|deserves better|#services|@\/components\/services/i;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.tsx?$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

describe("no services pitch", () => {
  it.each(["app", "components", "data"].flatMap(files))("%s", (path) => {
    expect(readFileSync(path, "utf8")).not.toMatch(SELLING);
  });
});
