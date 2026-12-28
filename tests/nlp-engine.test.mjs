import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const ROOT = process.cwd();

function loadTsModule(relPath) {
  const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = { exports: {} };
  const fn = new vm.Script(`(function(exports, module, require) { ${transpiled} })`, {
    filename: relPath,
  });
  fn.runInThisContext()(mod.exports, mod, () => ({}));
  return mod.exports;
}

test("NLP engine tokenizes words and sentences accurately", () => {
  const eng = loadTsModule("lib/nlp-engine.ts");
  const tokens = eng.tokenizeWords("Dr. Rao teaches NLP at REVA University!");
  assert.ok(tokens.includes("Dr"));
  assert.ok(tokens.includes("REVA"));
  const sents = eng.tokenizeSentences("Dr. Rao teaches NLP. Students love Python!");
  assert.equal(sents.length, 2);
});

test("NLP engine removes stopwords, stems, and lemmatizes", () => {
  const eng = loadTsModule("lib/nlp-engine.ts");
  const filtered = eng.removeStopwords(["the", "students", "are", "learning", "nlp"]);
  assert.deepEqual(filtered, ["students", "learning", "nlp"]);
  assert.equal(eng.stemWord("classification"), "classific");
  assert.equal(eng.lemmatizeWord("corpora"), "corpus");
});

test("NLP engine tags POS and classifies sentiment and spam", () => {
  const eng = loadTsModule("lib/nlp-engine.ts");
  const pos = eng.tagPOS(["The", "student", "writes", "clean", "code"]);
  assert.equal(pos[0].tag, "DT");
  const sentPos = eng.analyzeSentiment("Amazing and brilliant lecture!");
  assert.equal(sentPos.label, "Positive");
  const sentNeg = eng.analyzeSentiment("This broken tool is awful and terrible.");
  assert.equal(sentNeg.label, "Negative");
  const cls = eng.classifyText("URGENT winner claim FREE cash prize bonus offer!");
  assert.equal(cls[0].category, "Spam");
});
