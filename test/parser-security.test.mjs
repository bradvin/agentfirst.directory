import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile, mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { parseToolFile, readTools, validateContent } from "../scripts/lib/content.mjs";

const require = createRequire(import.meta.url);
const matterRequire = createRequire(require.resolve("gray-matter"));
const sourcePath = "tools/synthetic-parser.md";
const expression = "(globalThis.__agentfirstParserSentinel += 1, {name: 'Synthetic'})";

test("gray-matter resolves the approved patched YAML dependency", () => {
  assert.equal(matterRequire("js-yaml/package.json").version, "3.15.2");
});

test("bounded empty merge-source amplification is rejected by the real wrapper", () => {
  const size = 1000;
  const yaml = "arr: &arr [" + Array(size).fill("{}").join(",") + "]\ntargets:\n" + "  - <<: *arr\n".repeat(size);
  assert.throws(() => parseToolFile(`---\n${yaml}---\nSynthetic body`, sourcePath), /abnormal merge sequence size/);
});

for (const marker of ["js", "javascript", "JS", "JavaScript", " js", "\tjavascript", "json", "toml", "yaml js", "yaml;js", "yaml:javascript", "----js", "yaml\u0000"]) {
  test(`non-YAML/malformed marker ${JSON.stringify(marker)} never executes`, () => {
    globalThis.__agentfirstParserSentinel = 0;
    try {
      let error;
      try {
        parseToolFile(`---${marker}\n${expression}\n---\nBody`, sourcePath);
      } catch (caught) {
        error = caught;
      }
      assert.equal(globalThis.__agentfirstParserSentinel, 0, "supplied expression must never execute");
      assert.match(error?.message ?? "", /YAML frontmatter/);
    } finally {
      delete globalThis.__agentfirstParserSentinel;
    }
  });
}

for (const opening of ["---\n", "---yaml\n", "---yml\n", "--- \t\n", "\uFEFF---\r\n"]) {
  test(`safe YAML and body preserved with ${JSON.stringify(opening)}`, () => {
    const parsed = parseToolFile(`${opening}name: Synthetic\nbase: &base {kind: tool}\nmerged: {<<: *base, enabled: true}\nseoTitle: '  Synthetic title  '\n---\n\n# Synthetic body\n\n---js\nBody, not frontmatter\n`, sourcePath);
    assert.equal(parsed.name, "Synthetic");
    assert.deepEqual(parsed.merged, { kind: "tool", enabled: true });
    assert.equal(parsed.seoTitle, "Synthetic title");
    assert.equal(parsed.body, "# Synthetic body\n\n---js\nBody, not frontmatter");
    assert.equal(parsed.sourcePath, sourcePath);
    assert.equal(parsed.slugFromPath, "synthetic-parser");
  });
}

test("empty and absent frontmatter preserve the body", () => {
  for (const [raw, body] of [["", ""], ["---\n---\nBody", "Body"], ["---\n# comment\n---\nBody", "Body"], ["Body\n\n---js\nnot metadata", "Body\n\n---js\nnot metadata"]]) {
    assert.equal(parseToolFile(raw, sourcePath).body, body);
  }
});

test("unterminated YAML and JavaScript YAML tags fail closed", () => {
  assert.throws(() => parseToolFile("---\nname: Synthetic", sourcePath), /closing delimiter/);
  globalThis.__agentfirstParserSentinel = 0;
  try {
    assert.throws(() => parseToolFile(`---\nvalue: !!js/function 'function () { ${expression}; }'\n---\nBody`, sourcePath), /unknown tag/);
    assert.equal(globalThis.__agentfirstParserSentinel, 0);
  } finally {
    delete globalThis.__agentfirstParserSentinel;
  }
});

test("current trusted fixtures retain their parsed fields and body", async () => {
  const matter = require("gray-matter");
  for (const file of ["test/fixtures/valid/tools/paperclip.md", "test/fixtures/valid/tools/vapi.md"]) {
    const raw = await readFile(file, "utf8");
    const previous = matter(raw);
    assert.deepEqual(parseToolFile(raw, file), { ...previous.data, body: previous.content.trim(), sourcePath: file, slugFromPath: path.basename(file, ".md") });
  }
});

test("bulk enrichment and content validation share the rejecting boundary", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "agentfirst-parser-"));
  globalThis.__agentfirstParserSentinel = 0;
  try {
    await mkdir(path.join(root, "tools"));
    await mkdir(path.join(root, "categories"));
    await writeFile(path.join(root, "tools/synthetic.md"), `---javascript\n${expression}\n---\nBody`);
    await assert.rejects(readTools(root), /YAML frontmatter/);
    await assert.rejects(validateContent(root), /YAML frontmatter/);
    assert.equal(globalThis.__agentfirstParserSentinel, 0);
  } finally {
    delete globalThis.__agentfirstParserSentinel;
    await rm(root, { recursive: true, force: true });
  }
});
