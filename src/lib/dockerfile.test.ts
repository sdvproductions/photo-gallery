import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("Dockerfile migrate stage", () => {
  it("installs the same Prisma CLI as package.json", () => {
    const dockerfile = readFileSync("Dockerfile", "utf8");
    const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
      devDependencies?: Record<string, string>;
      dependencies?: Record<string, string>;
    };
    const wanted = pkg.devDependencies?.prisma ?? pkg.dependencies?.prisma;
    expect(dockerfile).toMatch(/AS migrate\n/);
    expect(dockerfile).toContain(`prisma@${wanted}`);
  });
});
