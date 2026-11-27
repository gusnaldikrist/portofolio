import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { portfolioData } from "../src/data/portfolio.ts";

function assertExactPublicAssetExists(assetPath: string) {
  const relative = assetPath.replace(/^\//, "");
  const fullPath = path.join(process.cwd(), "public", relative);
  assert.equal(fs.existsSync(fullPath), true, `Missing asset: ${assetPath}`);

  const dir = path.dirname(fullPath);
  const fileName = path.basename(fullPath);
  const actualEntries = fs.readdirSync(dir);
  assert.equal(
    actualEntries.includes(fileName),
    true,
    `Case mismatch for asset ${assetPath}: found ${actualEntries.join(", ")}`
  );
}

test("portfolioData contains exact 5 visual showcase projects with valid metadata", () => {
  assert.equal(portfolioData.projects.length, 5);
  const expectedIds = [
    "suaka",
    "slims-excel",
    "slims-self-checkout",
    "pindex",
    "bibliosheet",
  ];
  assert.deepEqual(
    portfolioData.projects.map((p) => p.id),
    expectedIds
  );

  for (const project of portfolioData.projects) {
    assert.ok(project.title.length > 0);
    assert.ok(project.problem.length > 0);
    assert.ok(project.solution.length > 0);
    assert.ok(project.screenshots.length >= 1);
  }
});

test("portfolioData contains 3 verified publications with https URLs", () => {
  assert.equal(portfolioData.publications.length, 3);
  for (const pub of portfolioData.publications) {
    assert.ok(pub.url.startsWith("https://"), `Invalid URL: ${pub.url}`);
    assert.ok(pub.indexBadge.length > 0);
  }
});

test("portfolioData contains no AI placeholder artifacts", () => {
  const serialized = JSON.stringify(portfolioData);
  const bannedTerms = ["example.com", "BAN-PT", "Penulis Pendamping", "TODO", "TBD"];
  for (const term of bannedTerms) {
    assert.equal(
      serialized.includes(term),
      false,
      `Found banned placeholder term: ${term}`
    );
  }
});

test("all profile and project screenshot assets exist on disk with exact casing", () => {
  assertExactPublicAssetExists(portfolioData.profile.avatarSrc);
  assertExactPublicAssetExists(portfolioData.profile.cvPdfUrl);
  for (const project of portfolioData.projects) {
    for (const shot of project.screenshots) {
      assertExactPublicAssetExists(shot.src);
    }
  }
});
