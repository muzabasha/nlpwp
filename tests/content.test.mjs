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

test("All 47 syllabus topics exist across Units 1–4 with 9 sections & 8 Colab cells", () => {
  const u1a = loadTsModule("content/topics/unit1a.ts").unit1ATopics;
  const u1b = loadTsModule("content/topics/unit1b.ts").unit1BTopics;
  const u2ta = loadTsModule("content/topics/unit2-text-a.ts").unit2TextATopics;
  const u2tb = loadTsModule("content/topics/unit2-text-b.ts").unit2TextBTopics;
  const u2oa = loadTsModule("content/topics/unit2-oop-a.ts").unit2OopATopics;
  const u2ob = loadTsModule("content/topics/unit2-oop-b.ts").unit2OopBTopics;
  const u3 = loadTsModule("content/topics/unit3.ts").unit3Topics;
  const u4 = loadTsModule("content/topics/unit4.ts").unit4Topics;

  assert.equal(u1a.length + u1b.length, 11);
  assert.equal(u2ta.length + u2tb.length + u2oa.length + u2ob.length, 22);
  assert.equal(u3.length, 7);
  assert.equal(u4.length, 7);

  const all = [...u1a, ...u1b, ...u2ta, ...u2tb, ...u2oa, ...u2ob, ...u3, ...u4];
  assert.equal(all.length, 47);

  for (const t of all) {
    assert.ok(t.background?.summary, `${t.id} missing background`);
    assert.ok(t.motivation?.whyItMatters, `${t.id} missing motivation`);
    assert.ok(t.problemStatement?.statement, `${t.id} missing problemStatement`);
    assert.ok(t.reflexiveQuestions?.length >= 2, `${t.id} needs >=2 reflexiveQuestions`);
    assert.ok(t.methodology?.algorithmSteps?.length >= 3, `${t.id} missing algorithmSteps`);
    assert.ok(t.realWorldApplications?.length >= 2, `${t.id} missing applications`);
    assert.equal(t.colabImplementation?.cells?.length, 8, `${t.id} must have 8 cells`);
    assert.ok(t.challenge?.sampleSolution, `${t.id} missing challenge solution`);
    assert.ok(t.reflectionAndDiscussion?.prompt, `${t.id} missing discussion`);
  }
});

test("All 10 practical experiments exist with required rubrics and 8 Colab cells", () => {
  const p1 = loadTsModule("content/experiments/part1.ts").experimentsPart1;
  const p2 = loadTsModule("content/experiments/part2.ts").experimentsPart2;
  const exps = [...p1, ...p2];
  assert.equal(exps.length, 10);

  for (const e of exps) {
    assert.ok(e.aim, `${e.id} missing aim`);
    assert.equal(e.cells.length, 8, `${e.id} must have 8 cells`);
    assert.ok(e.vivaQuestions.length >= 4, `${e.id} needs >=4 viva questions`);
    assert.ok(e.rubric.length >= 4, `${e.id} needs rubric`);
    const nbPath = path.join(ROOT, "notebooks", e.notebookFilename);
    const pubPath = path.join(ROOT, "public", "notebooks", e.notebookFilename);
    assert.ok(fs.existsSync(nbPath), `Missing ${nbPath}`);
    assert.ok(fs.existsSync(pubPath), `Missing ${pubPath}`);
    const parsed = JSON.parse(fs.readFileSync(nbPath, "utf8"));
    assert.equal(parsed.nbformat, 4);
  }
});

test("Assessment bank includes 48 questions across all 7 question types", () => {
  const qMod = loadTsModule("content/quizzes.ts");
  const qs = qMod.quizQuestions;
  assert.equal(qs.length, 48);
  const types = new Set(qs.map((q) => q.type));
  for (const req of [
    "mcq",
    "true-false",
    "fill-blank",
    "match",
    "predict-output",
    "short-answer",
    "conceptual",
  ]) {
    assert.ok(types.has(req), `Missing quiz type: ${req}`);
  }
});
